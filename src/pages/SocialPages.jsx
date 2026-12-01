import { Link, useParams } from 'react-router-dom'
import { useHobbyverse } from '../context/HobbyverseContext'
import CreatorCard from '../components/CreatorCard'
import PortfolioCard from '../components/PortfolioCard'

export function FollowingPage(){
  const {creators,followed}=useHobbyverse()
  const following=creators.filter(c=>followed.includes(c.id))
  return <main className="inner-page"><section className="page-hero"><p className="kicker">Your creative circle</p><h1>Following</h1><p>Creators you are currently following.</p></section><section className="section"><div className="directory-results">{following.length?<div className="directory-grid">{following.map(c=><CreatorCard key={c.id} creator={c}/>)}</div>:<div className="empty-state"><h2>Start following creators</h2><p>Visit a creator profile and select Follow to build your circle.</p><Link className="button" to="/creators">Discover creators</Link></div>}</div></section></main>
}

export function FollowersPage(){
  const {id}=useParams()
  const {creators,followed}=useHobbyverse()
  const selected=id?creators.find(c=>c.id===id):null
  const visible=selected?[selected]:creators.filter(c=>followed.includes(c.id))
  return <main className="inner-page"><section className="page-hero"><p className="kicker">Community connections</p><h1>{selected?`Followers · ${selected.name}`:'Followers'}</h1><p>{selected?'Local follower activity for this creator.':'Creators and your local follow activity.'}</p></section><section className="section">{selected?<div className="social-list">{followed.includes(selected.id)?<article className="social-profile"><div className="social-avatar">Y</div><div><strong>You</strong><span>Following locally on this device</span></div></article>:<div className="empty-state"><h2>No local followers added</h2><p>Follow this creator to add your local follower activity.</p><Link className="button" to={`/creator/${selected.id}`}>View profile</Link></div>}</div>:<div className="directory-grid">{visible.length?visible.map(c=><CreatorCard key={c.id} creator={c}/>):<div className="empty-state"><h2>No followers to show</h2><p>Follow a creator to see your local follower activity.</p><Link className="button" to="/creators">Find creators</Link></div>}</div>}</section></main>
}

export function LikedPhotosPage(){
  const {projects,interactions}=useHobbyverse()
  const liked=projects.filter(p=>interactions.likes.includes(p.id))
  return <main className="inner-page"><section className="page-hero"><p className="kicker">Saved inspiration</p><h1>Liked Photos</h1><p>Creative posts you have liked are kept on this device.</p></section><section className="section">{liked.length?<div className="portfolio-grid">{liked.map(p=><PortfolioCard key={p.id} project={p}/>)}</div>:<div className="empty-state"><h2>No liked photos yet</h2><p>Open a project and select Like to add it here.</p><Link className="button" to="/explore">Explore creativity</Link></div>}</section></main>
}
