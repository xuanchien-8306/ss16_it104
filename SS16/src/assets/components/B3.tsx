import { Component } from 'react'
import './b3.css'
const variants = [
    "Primary",
    "Secondary",
    "Success",
    "Warning",
    "Danger",
    "Info",
    "Light",
    "Dark",
    "Link",
]
export default class B3 extends Component {
    
  render() {
    return (    
      <div className='container'>
         {variants.map((variant) => (
            <button key={variant} className={`btn-${variant}`}>{variant}</button>
         ))}
      </div>
    )
  }
}
