import { roles } from '@/lib/content';

export default function Roles() {
  return <section id="me" className="wrap section">
    <h2>From the first line of code<br/>to the <em>main stage.</em></h2>
    <div className="roles">{roles.map((r,i)=>
      <div key={r.title}><small>0{i+1}</small><h3>{r.title}</h3><p>{r.text}</p></div>)}</div>
  </section>;
}
