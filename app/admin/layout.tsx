// Admin paneli derleme anında önceden üretilmesin (Supabase env'i build'de yoksa önizleme
// derlemeleri patlıyordu). Client bileşendeki `dynamic` export'u etkisizdir; bu server layout'ta etkilidir.
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
