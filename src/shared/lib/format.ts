const dateFmt = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
const numFmt = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 })

export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T12:00:00`))
export const formatNumber = (n: number) => numFmt.format(n)
export const formatKg = (n: number) => `${numFmt.format(n)} kg`
export const todayIso = () => new Date().toLocaleDateString('sv-SE')
