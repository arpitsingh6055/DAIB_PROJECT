from pathlib import Path
import os
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import r2_score
os.chdir(Path(__file__).resolve().parent)
d=pd.read_csv('Clean_plaza_month.csv').query("plaza=='kashi'").sort_values('month')
m=pd.PeriodIndex(d.month,freq='M')
assert m.equals(pd.period_range('2022-04','2026-11',freq='M'))
q=d.transactions.to_numpy()
r=d.rupees.to_numpy()/1e7
days=d.days.to_numpy()
a=2*np.pi*(m.month.to_numpy()-1)/12
X=np.column_stack([np.arange(len(q)),np.sin(a),np.cos(a),np.sin(2*a),np.cos(2*a)])
rows=[]
for n in [*range(18,42),48]:
 t=np.arange(n+1,n+7)
 scale=StandardScaler().fit(X[:n])
 reg=Ridge(alpha=10).fit(scale.transform(X[:n]),q[:n]/days[:n])
 ridge=reg.predict(scale.transform(X[t]))*days[t]
 mix=(ridge+q[t-12])/2
 for j,k in enumerate(t):
  rows.append([str(m[n-1]),str(m[k]),ridge[j],mix[j],mix[j]*r[n-1]/q[n-1],mix[j]*r[n-3:n].sum()/q[n-3:n].sum()])
f=pd.DataFrame(rows,columns=['as_of','target','ridge_check','Blend','LastRate','QuarterRate'])
stats=[];blocks=[];events=[]
for task,name,models,baseline in [('traffic','Kashi_predictions.csv',['Seasonal','Growth','ANN','Ridge','Blend'],'Ridge'),('receipts_cr','Revenue_predictions_cr.csv',['Seasonal','ANN','Ridge','Recent_yield','LastRate','QuarterRate'],'Seasonal')]:
 b=pd.read_csv(name).merge(f,on=['as_of','target'],validate='1:1')
 assert len(b)==150 and (b.groupby('as_of').size()==6).all()
 if task=='traffic':assert np.allclose(b.Ridge,b.ridge_check,rtol=0,atol=.001)
 assert np.allclose(b.actual,(q if task=='traffic' else r)[m.get_indexer(pd.PeriodIndex(b.target,freq='M'))])
 b[['phase','as_of','target','actual']+models].to_csv(task+'_forecasts.csv',index=False)
 for phase,s in [('selection',b.query("phase=='selection'")),('check',b.query("phase=='check'")),('all_pre',b.query("phase!='event'"))]:
  base=(s[baseline]-s.actual).groupby(s.as_of).sum().abs()
  for z in models:
   err=s[z]-s.actual
   net=err.groupby(s.as_of).sum()
   stats.append(dict(task=task,phase=phase,model=z,windows=len(net),MAE_6m=net.abs().mean(),bias_6m=net.mean(),monthly_WAPE_pct=100*err.abs().sum()/s.actual.sum(),monthly_RMSE=np.sqrt((err**2).mean()),monthly_R2=r2_score(s.actual,s[z]),monthly_MSE=(err**2).mean(),MAE_gain_pct=100*(1-net.abs().mean()/base.mean()),wins_vs_base=(net.abs()<base).sum()))
   if phase=='all_pre':
    for dt,v in net.items():blocks.append([task,dt,z,v,abs(v)])
 event=b[b.phase=='event']
 for z in models:events.append([task,z,event[z].sum(),event.actual.sum(),(event[z]-event.actual).sum()])
pd.DataFrame(blocks,columns=['task','as_of','model','signed_error','absolute_error']).to_csv('Window_errors.csv',index=False)
pd.DataFrame(events,columns=['task','model','forecast','actual','gap']).to_csv('Event_check.csv',index=False)
s=pd.DataFrame(stats)
s.to_csv('Performance_metrics.csv',index=False)
print(s.query("phase!='selection'").drop(columns=['monthly_MSE']).round(3).to_string(index=False))
import matplotlib.pyplot as plt
fig,axs=plt.subplots(2,2,figsize=(12,7.3))
fig.subplots_adjust(left=.11,right=.97,bottom=.195,top=.73,hspace=.68,wspace=.33)
navy='#17354c';teal='#00766a';orange='#bb4721'
fig.text(.061,.912,'Kashi  |  Did the revised forecasts reduce errors?',fontsize=22,weight='bold',color=navy)
fig.text(.061,.855,'Mean absolute error in six-month totals. Lower is better. The latest six windows are part of the full 24.',color=navy,fontsize=12)
for i,(task,base,mod,title,unit) in enumerate([('traffic','Ridge','Blend','Traffic  /  transactions',''),('receipts_cr','Seasonal','LastRate','Receipts  /  ₹ crore','')]):
 fig.text(.11+.49*i,.78,title,weight='bold',color=navy,fontsize=13)
 for j,(phase,lab) in enumerate([('all_pre','All 24 windows'),('check','Latest 6 windows')]):
  ax=axs[j,i]
  a=s[(s.task==task)&(s.phase==phase)].set_index('model')
  x,y=a.loc[[base,mod],'MAE_6m']
  color=teal if y<x else orange
  ax.barh([1,0],[x,y],color=['#8da7b8',color],height=.57)
  ax.set_yticks([1,0],['Before','After'],color=navy)
  ax.set_xlim(0,130000 if not i else 7.8);ax.set_xticks([]);ax.tick_params(length=0,pad=6)
  ax.spines[:].set_visible(False)
  for k,val in enumerate([x,y]):ax.text(val+ax.get_xlim()[1]*.025,1-k,f'{val:,.0f}' if not i else f'{val:.2f}',va='center',color=navy,weight='bold')
  ax.set_title(lab,loc='left',fontsize=11,color=navy)
  ax.set_title(f'{abs(1-y/x):.1%} '+('lower' if y<x else 'higher'),loc='right',fontsize=11,color=color,weight='bold')
fig.text(.06,.116,'Traffic compares Ridge with an equal blend of Ridge and last year’s counts. Receipts compare last year’s collections',color=navy,fontsize=10.5)
fig.text(.06,.087,'with the blended traffic forecast times the most recent monthly receipt per transaction.',color=navy,fontsize=10.5)
fig.text(.06,.035,'Source   /   IHMCL monthly extracts, Kashi. Rolling forecast windows overlap. The April 2026 opening is excluded from scoring.',color='#4e687c',fontsize=9)
fig.savefig('Model_comparison.png',dpi=155)
