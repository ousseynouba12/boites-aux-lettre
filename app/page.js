import { db } from '@/lib/db'
import Boite from './Boite'

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

export default async function Home() {
  const { data } = await db()
    .from('lettres')
    .select('id,titre,date_lettre,ouverte_le')
    .order('date_lettre', { ascending: false })
  return (
    <main>
      <header>
        <h1>La boîte aux lettres</h1>
        <p>Des mots écrits à la main, rien que pour toi</p>
        <div className="deco">✦ ✦ ✦</div>
      </header>
      <Boite initial={data || []} />
    </main>
  )
}
