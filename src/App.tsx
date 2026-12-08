import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronRight,
  Compass,
  Dices,
  Leaf,
  LoaderCircle,
  RotateCcw,
  Search,
  Sparkles,
  Weight,
} from 'lucide-react'

type Pokemon = {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number | null
  types: { slot: number; type: { name: string } }[]
  abilities: { ability: { name: string }; is_hidden: boolean }[]
  sprites: {
    front_default: string | null
    other?: { 'official-artwork'?: { front_default: string | null } }
  }
  stats: { base_stat: number; stat: { name: string } }[]
}

type ViewState = 'idle' | 'loading' | 'success' | 'error' | 'not-found'

const API_URL = 'https://pokeapi.co/api/v2/pokemon'

async function buscarPokemon(termo: string, signal?: AbortSignal): Promise<Pokemon> {
  const resposta = await fetch(`${API_URL}/${encodeURIComponent(termo.toLowerCase())}`, { signal })

  if (resposta.status === 404) {
    const erro = new Error('Pokémon não encontrado')
    erro.name = 'NotFoundError'
    throw erro
  }

  if (!resposta.ok) {
    throw new Error(`A API respondeu com o erro HTTP ${resposta.status}.`)
  }

  return (await resposta.json()) as Pokemon
}

function formatarNome(nome: string) {
  return nome.replaceAll('-', ' ')
}

function App() {
  const [termo, setTermo] = useState('')
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [estado, setEstado] = useState<ViewState>('idle')
  const [mensagemErro, setMensagemErro] = useState('')
  const [erroValidacao, setErroValidacao] = useState('')

  // Exercício guiado: a função assíncrona é chamada pelo efeito ao montar a tela.
  useEffect(() => {
    const controller = new AbortController()

    async function carregarPokemonInicial() {
      setEstado('loading')
      try {
        const resultado = await buscarPokemon('25', controller.signal)
        setPokemon(resultado)
        setEstado('success')
      } catch (erro) {
        if (controller.signal.aborted) return
        if (erro instanceof Error && erro.name === 'NotFoundError') {
          setEstado('not-found')
        } else {
          setMensagemErro('Não foi possível carregar os dados iniciais. Confira sua conexão e tente novamente.')
          setEstado('error')
        }
      }
    }

    void carregarPokemonInicial()
    return () => controller.abort()
  }, [])

  async function executarBusca(busca: string) {
    setPokemon(null)
    setEstado('loading')
    setMensagemErro('')

    try {
      const resultado = await buscarPokemon(busca)
      setPokemon(resultado)
      setEstado('success')
    } catch (erro) {
      if (erro instanceof Error && erro.name === 'NotFoundError') {
        setEstado('not-found')
      } else {
        setMensagemErro('A conexão falhou. Verifique sua internet e tente novamente.')
        setEstado('error')
      }
    }
  }

  async function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const busca = termo.trim()

    if (!busca) {
      setErroValidacao('Digite o nome ou o número de um Pokémon para buscar.')
      return
    }
    if (!/^[a-zA-Z0-9-]+$/.test(busca)) {
      setErroValidacao('Use apenas letras, números ou hífen na busca.')
      return
    }

    setErroValidacao('')
    await executarBusca(busca)
  }

  function limparBusca() {
    setTermo('')
    setErroValidacao('')
    setMensagemErro('')
    setEstado('idle')
    setPokemon(null)
  }

  const imagem = pokemon?.sprites.other?.['official-artwork']?.front_default ?? pokemon?.sprites.front_default

  return (
    <main className="min-h-screen overflow-hidden px-5 pb-12 pt-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-ink/10 pb-5">
          <a className="brand-mark" href="#inicio" aria-label="PokéBusca, início">
            <span className="brand-symbol"><Compass size={22} strokeWidth={2.2} /></span>
            <span className="brand-name">campo<span>dex</span><small>GUIA DE ESPÉCIES</small></span>
          </a>
          <div className="hidden items-center gap-2 rounded-full border border-ink/10 bg-white/55 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-ink/55 sm:flex">
            <span className="live-dot" /> Dados da PokéAPI
          </div>
          <a className="github-link" href="https://github.com/hermesneto-dev/ENTREGAVEL6" target="_blank" rel="noreferrer">
            projeto <ArrowUpRight size={15} />
          </a>
        </header>

        <section id="inicio" className="intro-grid">
          <div className="intro-copy">
            <p className="eyebrow"><Leaf size={15} /> CADERNO DE EXPLORAÇÃO <span>·</span> Nº 06</p>
            <h1>O mundo natural<br />é cheio de <em>surpresas.</em></h1>
            <p className="intro-text">Uma pequena busca, um novo encontro. Consulte o guia e descubra os detalhes de cada Pokémon.</p>
            <div className="field-note"><span className="note-number">01</span><span>REGISTRO DE CAMPO</span><span className="note-rule" /><span>REGIÃO KANTO</span></div>
          </div>
          <aside className="field-stamp" aria-label="Ilustração de Pokébola">
            <div className="stamp-orbit orbit-one" /><div className="stamp-orbit orbit-two" />
            <div className="stamp-pokeball"><span className="ball-shine" /><span className="ball-center"><i /></span></div>
            <span className="stamp-coord">35°41′22″N<br />139°41′30″E</span>
            <span className="stamp-caption">OBSERVAR · CATALOGAR · APRENDER</span>
          </aside>
        </section>

        <section className="search-panel" aria-label="Busca de Pokémon">
          <div className="search-heading"><span className="search-index">A.</span><div><p className="section-kicker">CONSULTAR ESPÉCIE</p><p className="search-helper">Nome ou número da Pokédex nacional</p></div></div>
          <form className="search-form" onSubmit={handleSubmit} noValidate>
            <label className="sr-only" htmlFor="pokemon-search">Nome ou número do Pokémon</label>
            <div className={`search-input-wrap ${erroValidacao ? 'has-error' : ''}`}>
              <Search size={19} aria-hidden="true" />
              <input id="pokemon-search" value={termo} onChange={(e) => { setTermo(e.target.value); if (erroValidacao) setErroValidacao('') }} placeholder="Ex.: pikachu ou 25" autoComplete="off" aria-describedby={erroValidacao ? 'validation-error' : undefined} />
              {termo && <button className="input-clear" type="button" aria-label="Limpar campo" onClick={() => setTermo('')}><RotateCcw size={15} /></button>}
            </div>
            <button className="search-button" type="submit"><span>Buscar</span><ArrowUpRight size={17} /></button>
          </form>
          {erroValidacao && <p className="validation-error" id="validation-error" role="alert">{erroValidacao}</p>}
          <p className="search-footnote"><Sparkles size={13} /> Experimente um nome, como <button type="button" onClick={() => setTermo('bulbasaur')}>bulbasaur</button> ou <button type="button" onClick={() => setTermo('eevee')}>eevee</button></p>
        </section>

        <section className="results-section" aria-live="polite" aria-busy={estado === 'loading'}>
          <div className="results-heading"><div><p className="section-kicker">CADERNO DE REGISTROS</p><h2>{estado === 'success' && pokemon ? 'Espécie em foco' : 'Área de observação'}</h2></div><span className="result-count">{estado === 'success' && pokemon ? `REGISTRO Nº ${String(pokemon.id).padStart(3, '0')}` : 'AGUARDANDO BUSCA'}</span></div>

          {estado === 'loading' && <div className="state-card loading-card"><div className="loader-orbit"><LoaderCircle size={28} /></div><div><p className="state-title">Consultando o guia…</p><p className="state-copy">Buscando dados na PokéAPI. Só um instante.</p></div><span className="loading-signal">PROCESSANDO</span></div>}

          {estado === 'error' && <div className="state-card message-card error-card" role="alert"><div className="state-icon error-icon">!</div><div><p className="state-title">Não conseguimos acessar o guia.</p><p className="state-copy">{mensagemErro || 'Ocorreu um erro de conexão.'}</p></div><button className="text-action" onClick={() => { void executarBusca(termo.trim() || '25') }} type="button">Tentar novamente <RotateCcw size={15} /></button></div>}

          {estado === 'not-found' && <div className="state-card message-card empty-card"><div className="not-found-illustration"><Search size={27} /><span>?</span></div><div className="not-found-copy"><p className="state-title">Nenhum Pokémon por aqui.</p><p className="state-copy">Esse registro não existe no guia. Confira a escrita ou tente outro número.</p></div><button className="clear-button" onClick={limparBusca} type="button"><RotateCcw size={15} /> Limpar busca</button></div>}

          {estado === 'idle' && <div className="state-card idle-card"><div className="idle-icon"><Dices size={23} /></div><p className="state-copy">Digite um nome ou número acima para abrir um novo registro.</p><button className="text-action" onClick={() => { setTermo(String(Math.floor(Math.random() * 151) + 1)); document.getElementById('pokemon-search')?.focus() }} type="button">Surpreenda-me <ChevronRight size={15} /></button></div>}

          {estado === 'success' && pokemon && <article className="pokemon-card grid overflow-hidden rounded-md border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="pokemon-art-panel">
              <div className="art-topline"><span>FIG. {String(pokemon.id).padStart(3, '0')}</span><span>POKÉDEX NACIONAL</span></div>
              <span className="art-watermark">{String(pokemon.id).padStart(3, '0')}</span>
              {imagem ? <img className="pokemon-art" src={imagem} alt={`Ilustração de ${formatarNome(pokemon.name)}`} /> : <div className="art-fallback"><Leaf size={42} /></div>}
              <div className="art-caption"><span>ESPÉCIME REGISTRADO</span><span className="caption-line" /><Check size={14} /></div>
            </div>
            <div className="pokemon-details">
              <div className="pokemon-title-row"><div><p className="section-kicker">REGISTRO DE ESPÉCIE <span className="title-dot">·</span> #{String(pokemon.id).padStart(3, '0')}</p><h3>{formatarNome(pokemon.name)}</h3></div><span className="verified-seal"><Check size={15} /></span></div>
              <p className="species-subtitle">Pokémon catalogado <span>·</span> Dados atualizados</p>
              <div className="type-list" aria-label="Tipos">{pokemon.types.map(({ type }) => <span key={type.name} className={`type-chip type-${type.name}`}>{type.name}</span>)}</div>
              <div className="detail-divider"><span>MEDIDAS DE CAMPO</span><span className="divider-dots">············</span><span>02</span></div>
              <div className="measurements"><div className="measurement"><span className="measure-icon"><ArrowUp size={15} /></span><span className="measure-label">ALTURA</span><strong>{(pokemon.height / 10).toLocaleString('pt-BR')} <small>m</small></strong></div><div className="measurement"><span className="measure-icon"><Weight size={15} /></span><span className="measure-label">PESO</span><strong>{(pokemon.weight / 10).toLocaleString('pt-BR')} <small>kg</small></strong></div><div className="measurement"><span className="measure-icon"><Sparkles size={15} /></span><span className="measure-label">EXP. BASE</span><strong>{pokemon.base_experience ?? '—'} <small>pts</small></strong></div></div>
              <div className="detail-divider abilities-divider"><span>HABILIDADES</span><span className="divider-dots">············</span><span>03</span></div>
              <div className="ability-list">{pokemon.abilities.slice(0, 3).map(({ ability, is_hidden }) => <span key={ability.name} className="ability-item">{formatarNome(ability.name)}{is_hidden && <small>OCULTA</small>}</span>)}</div>
              <div className="card-footer"><span><span className="live-dot" /> FONTE: POKEAPI</span><span>FICHA DE CAMPO <Leaf size={13} /></span></div>
            </div>
          </article>}
        </section>
        <footer className="page-footer"><span>CAMPODEX <span className="footer-separator">/</span> CADERNO 06</span><span>FEITO PARA QUEM OBSERVA O MUNDO</span><span>2025—26</span></footer>
      </div>
    </main>
  )
}

export default App
