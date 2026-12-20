import { useState } from 'react'

type Post = { id: number; name: string; handle: string; time: string; text: string; likes: number; avatar: string; liked: boolean }

const initialPosts: Post[] = [
  { id: 1, name: 'Sofie Larsen', handle: '@sofielarsen', time: '12 min', text: 'Den bedste slags dage er dem, hvor man bare er sammen. 🤍', likes: 24, avatar: 'SL', liked: false },
  { id: 2, name: 'Noah Jensen', handle: '@noahj', time: '38 min', text: 'Nogen der er klar på en spontan kaffetur senere?', likes: 8, avatar: 'NJ', liked: false },
  { id: 3, name: 'Emma Nguyen', handle: '@emmanguyen', time: '1 time', text: 'Små øjeblikke, store minder. ✨', likes: 41, avatar: 'EN', liked: false },
]

const stories = [{ name: 'Din story', initials: '+', own: true }, { name: 'Sofie', initials: 'SL' }, { name: 'Noah', initials: 'NJ' }, { name: 'Emma', initials: 'EN' }, { name: 'Lucas', initials: 'LM' }]

export default function App() {
  const [dark, setDark] = useState(false)
  const [tab, setTab] = useState('Hjem')
  const [posts, setPosts] = useState(initialPosts)
  const [draft, setDraft] = useState('')
  const [composerOpen, setComposerOpen] = useState(false)

  function publish() {
    if (!draft.trim()) return
    setPosts([{ id: Date.now(), name: 'Dig', handle: '@dig', time: 'lige nu', text: draft.trim(), likes: 0, avatar: 'DU', liked: false }, ...posts])
    setDraft('')
    setComposerOpen(false)
  }

  function toggleLike(id: number) {
    setPosts(posts.map(post => post.id === id ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) } : post))
  }

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">t</span><span>Together</span></a>
        <div className="side-label">MENU</div>
        {['Hjem', 'Udforsk', 'Beskeder', 'Venner', 'Videoer'].map((item, i) => <button key={item} className={tab === item ? 'side-link active' : 'side-link'} onClick={() => setTab(item)}><span className="nav-symbol">{['⌂', '⌕', '▤', '♡', '▷'][i]}</span>{item}{item === 'Beskeder' && <span className="unread">2</span>}</button>)}
        <div className="sidebar-bottom"><div className="mini-profile"><div className="avatar">DU</div><div><strong>Din profil</strong><small>@dig</small></div><span className="more">···</span></div></div>
      </aside>

      <main className="main">
        <header className="topbar"><div className="mobile-brand">together<span>.</span></div><div className="search"><span>⌕</span><input placeholder="Søg efter venner, opslag..." /></div><div className="top-actions"><button className="icon-button" aria-label="Notifikationer">♧<i /></button><button className="icon-button" onClick={() => setDark(!dark)} aria-label="Skift tema">{dark ? '☼' : '☾'}</button><div className="avatar small">DU</div></div></header>

        <div className="content">
          <section className="feed-column">
            <div className="welcome"><div><p className="eyebrow">SØNDAG · DIT FÆLLESSKAB</p><h1>Godt at se dig igen.</h1><p className="muted">Her er, hvad der sker i din verden.</p></div><div className="welcome-mark">t.</div></div>

            <section className="stories-section"><div className="section-heading"><h2>Stories</h2><button className="subtle-button">Se alle</button></div><div className="stories">{stories.map((story, i) => <button className="story" key={story.name}><div className={story.own ? 'story-ring own' : 'story-ring'}><div className={'story-avatar tone-' + i}>{story.initials}</div></div><span>{story.name}</span></button>)}</div></section>

            <section className="feed-section"><div className="section-heading"><h2>Dit feed</h2><button className="filter-button">Seneste⌄</button></div>
              <div className="composer"><div className="avatar">DU</div><button className="composer-placeholder" onClick={() => setComposerOpen(true)}>Hvad har du på hjerte?</button><button className="post-button" onClick={() => setComposerOpen(true)}>Del opslag</button></div>
              {composerOpen && <div className="compose-box"><textarea autoFocus value={draft} onChange={e => setDraft(e.target.value)} placeholder="Skriv noget til dine venner..." /><div className="compose-actions"><button className="subtle-button" onClick={() => setComposerOpen(false)}>Annuller</button><button className="post-button" onClick={publish}>Del opslag</button></div></div>}
              {posts.map(post => <article className="post" key={post.id}><div className="post-head"><div className="avatar">{post.avatar}</div><div className="post-author"><strong>{post.name}</strong><span>{post.handle} · {post.time}</span></div><button className="more-button">···</button></div><p className="post-text">{post.text}</p><div className="post-actions"><button onClick={() => toggleLike(post.id)} className={post.liked ? 'liked' : ''}><span>♡</span>{post.likes}</button><button><span>◯</span> Kommenter</button><button><span>↗</span> Del</button></div></article>)}
            </section>
          </section>

          <aside className="right-column"><section className="right-card"><div className="section-heading"><h3>Venner online</h3><span className="online-count">4 online</span></div>{[{n:'Sofie Larsen',s:'Aktiv nu',a:'SL'},{n:'Noah Jensen',s:'Aktiv nu',a:'NJ'},{n:'Emma Nguyen',s:'Aktiv nu',a:'EN'},{n:'Lucas Madsen',s:'Aktiv nu',a:'LM'}].map((p,i)=><div className="friend" key={p.a}><div className={'avatar tone-' + i}>{p.a}<i className="online-dot" /></div><div><strong>{p.n}</strong><small>{p.s}</small></div><button className="message-icon">↗</button></div>)}<button className="all-friends">Se alle venner <span>→</span></button></section>
            <section className="quote-card"><span className="quote-mark">“</span><p>Livet bliver lidt bedre, når vi deler det med hinanden.</p><small>DET ER DET, TOGETHER HANDLER OM</small></section>
            <div className="footer-links">Om · Privatliv · Vilkår<br/>© 2026 Together</div>
          </aside>
        </div>
      </main>

      <nav className="mobile-nav">{['Hjem', 'Udforsk', 'Beskeder', 'Venner', 'Profil'].map((item,i)=><button key={item} onClick={() => setTab(item)} className={tab===item?'selected':''}><span>{['⌂','⌕','▤','♡','◯'][i]}</span>{item}</button>)}</nav>
    </div>
  )
}
