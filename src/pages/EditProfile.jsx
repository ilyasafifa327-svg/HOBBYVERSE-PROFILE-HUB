import { useParams } from 'react-router-dom'
import CreateProfile from './CreateProfileSimple'
export default function EditProfile(){const {id}=useParams();return <CreateProfile editId={id}/>}