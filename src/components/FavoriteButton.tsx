import { useFavoritesStore } from '../stores/favoritesStore'

type Props = { id: string; name: string }

export default function FavoriteButton({ id, name }: Props) {
  const isFavorite = useFavoritesStore((state) => state.favorites.includes(id))
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
  return (
    <button type="button" aria-pressed={isFavorite} aria-label={`${isFavorite ? 'Quitar favorito' : 'Agregar favorito'}: ${name}`} onClick={() => toggleFavorite(id)}>
      {isFavorite ? '★ Quitar favorito' : '☆ Agregar favorito'}
    </button>
  )
}
