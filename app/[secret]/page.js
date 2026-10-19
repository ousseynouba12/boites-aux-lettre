import { notFound } from 'next/navigation'
import Admin from './Admin'

// N'importe quelle adresse autre que ADMIN_PATH renvoie une page 404 normale.

export const dynamic = 'force-dynamic'

export default async function Home() {
  const { data, error } = await db()
  .from('lettres')
  .select('id,titre,date_lettre,ouverte_le')
  .order('date_lettre', { ascending: false })

console.log('SUPABASE PUBLIC READ:', {
  data,
  error: error
    ? { message: error.message, code: error.code }
    : null,
})
  if (error) {
    console.error('Erreur Supabase sur la page publique :', error)
  } else {
    console.log('Lettres récupérées :', data)
  }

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
