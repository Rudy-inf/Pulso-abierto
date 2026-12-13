import { afterEach, describe, expect, it, vi } from 'vitest'
import { getCryptoPrices } from '../services/cryptoService'

afterEach(() => { vi.unstubAllGlobals() })

describe('Servicio CoinGecko', () => {
  it('construye la consulta y normaliza una respuesta exitosa', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ bitcoin: { ars: 500 } }) })
    vi.stubGlobal('fetch', fetchMock)
    await expect(getCryptoPrices(['bitcoin'], 'ars')).resolves.toEqual([
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: 500 },
    ])
    const url = new URL(fetchMock.mock.calls[0][0])
    expect(url.pathname).toBe('/api/v3/simple/price')
    expect(url.searchParams.get('ids')).toBe('bitcoin')
    expect(url.searchParams.get('vs_currencies')).toBe('ars')
  })
  it('rechaza una respuesta HTTP fallida', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 429 }))
    await expect(getCryptoPrices(['bitcoin'], 'usd')).rejects.toThrow('429')
  })
  it('devuelve una colección vacía ante una respuesta sin cotizaciones', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }))
    await expect(getCryptoPrices(['bitcoin'], 'usd')).resolves.toEqual([])
  })
  it('rechaza precios con tipos incorrectos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ bitcoin: { usd: '500' } }) }))
    await expect(getCryptoPrices(['bitcoin'], 'usd')).rejects.toThrow('no es válida')
  })
})
