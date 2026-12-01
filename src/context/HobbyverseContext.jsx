import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { creators as seedCreators, initialProjects } from '../data/creators'

const HobbyverseContext = createContext()
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }

export function HobbyverseProvider({ children }) {
  const [theme,setTheme] = useState(()=>load('hv-theme','light'))
  const [creators,setCreators] = useState(()=>{
    const stored=load('hv-creators',seedCreators)
    const ids=new Set(stored.map(c=>c.id))
    return [...stored,...seedCreators.filter(c=>!ids.has(c.id))]
  })
  const [projects,setProjects] = useState(()=>load('hv-projects',initialProjects))
  const [followed,setFollowed] = useState(()=>load('hv-followed',[]))
  const [collections,setCollections] = useState(()=>load('hv-collections',[]))
  const [interactions,setInteractions] = useState(()=>load('hv-interactions',{likes:[],claps:[],appreciations:[]}))
  const [journal,setJournal] = useState(()=>load('hv-journal',{}))

  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('hv-theme',JSON.stringify(theme))},[theme])
  useEffect(()=>localStorage.setItem('hv-creators',JSON.stringify(creators)),[creators])
  useEffect(()=>localStorage.setItem('hv-projects',JSON.stringify(projects)),[projects])
  useEffect(()=>localStorage.setItem('hv-followed',JSON.stringify(followed)),[followed])
  useEffect(()=>localStorage.setItem('hv-collections',JSON.stringify(collections)),[collections])
  useEffect(()=>localStorage.setItem('hv-interactions',JSON.stringify(interactions)),[interactions])
  useEffect(()=>localStorage.setItem('hv-journal',JSON.stringify(journal)),[journal])

  const toggleFollow = id => setFollowed(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])
  const toggleCollection = item => setCollections(v=>v.some(x=>x.id===item.id)?v.filter(x=>x.id!==item.id):[...v,item])
  const toggleInteraction = (type,id) => setInteractions(v=>{const list=v[type]||[];return {...v,[type]:list.includes(id)?list.filter(x=>x!==id):[...list,id]}})
  const addComment = (projectId,comment) => setProjects(v=>v.map(p=>p.id===projectId?{...p,comments:[...(p.comments||[]),comment]}:p))
  const deleteComment = (projectId,commentId) => setProjects(v=>v.map(p=>p.id===projectId?{...p,comments:p.comments.filter(c=>c.id!==commentId)}:p))
  const addCreator = creator => setCreators(v=>[creator,...v])
  const updateCreator = creator => setCreators(v=>v.map(c=>c.id===creator.id?creator:c))
  const deleteCreator = id => {setCreators(v=>v.filter(c=>c.id!==id));setProjects(v=>v.filter(p=>p.creatorId!==id));setFollowed(v=>v.filter(x=>x!==id))}

  const value=useMemo(()=>({theme,setTheme,creators,setCreators,projects,setProjects,followed,toggleFollow,collections,toggleCollection,interactions,toggleInteraction,addComment,deleteComment,journal,setJournal,addCreator,updateCreator,deleteCreator}),[theme,creators,projects,followed,collections,interactions,journal])
  return <HobbyverseContext.Provider value={value}>{children}</HobbyverseContext.Provider>
}
export const useHobbyverse=()=>useContext(HobbyverseContext)