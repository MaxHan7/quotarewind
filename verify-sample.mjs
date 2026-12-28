// Recompute the four synthetic rows from a QuotaRewind 1.0 CSV with Node.js.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const source = process.argv[2] || new URL('./comparison.csv',import.meta.url)
const [header, ...rows] = readFileSync(source,'utf8').trim().split(/\r?\n/)
assert.equal(header,'start_utc,end_utc,model,effort,change_pp,no_local_record_pp,records,input,cached_input,output,input_per_pp,sample')
assert.equal(rows.length,4,'Select the built-in 5-hour sample and default model.')
const [target,...prior] = rows.map(row=>{
  const c = row.split(',')
  assert.equal(c.length,12)
  assert.equal(c[11],'true','Use the synthetic sample only.')
  assert.deepEqual(c.slice(2,4),['gpt-6.3-astra','high'])
  const start=Date.parse(c[0]),end=Date.parse(c[1]),points=Number(c[4]),gap=Number(c[5]),input=Number(c[7])
  assert(start<end && points>=20 && points>gap && gap>=0 && input>0)
  assert(Math.abs(input/points-Number(c[10]))<0.0001)
  return {start,end,points,gap,input}
})
assert(prior.every(row=>row.end<target.start && row.gap===0))
const total = key => prior.reduce((sum,row)=>sum+row[key],0)
const baseline = total('input')/total('points')
const observed = target.input/target.points
const sensitivity = target.input/(target.points-target.gap)
const versus = ratio=>Number(((ratio/baseline-1)*100).toFixed(1))
assert.deepEqual([total('input'),total('points'),target.input,target.points,target.gap],[9680769,126,2744689,54,9])
assert.deepEqual([Math.round(baseline),Math.round(observed),versus(observed),Math.round(sensitivity),versus(sensitivity)],[76832,50828,-33.8,60993,-20.6])
console.log('SAMPLE · three earlier groups', Math.round(baseline), 'input tokens per point')
console.log('Selected group', Math.round(observed), versus(observed)+'%')
console.log('Leaving out unmatched points', Math.round(sensitivity), versus(sensitivity)+'%')
