import handler from '../api/propose.mjs'

function run(label, body) {
  return new Promise(async (resolve) => {
    const res = {
      code: 200,
      status(c) { this.code = c; return this },
      json(o) { console.log(label, '->', this.code, JSON.stringify(o)); resolve() },
    }
    await handler({ method: 'POST', body }, res)
  })
}

await run('T1 bad path (p01)', { src: 'src/pages/p01.tsx:4:6', complaint: 'font too small' })
await run('T2 no complaint', { src: 'src/pages/d01.tsx:21:6' })
await run('T3 real fix', { src: 'src/pages/d01.tsx:21:6', complaint: 'font too small and low contrast', tag: 'p', styles: { fontSize: '11px', color: 'rgb(209, 213, 219)' } })