import { Component } from 'react'
import './b6.css'
interface isDarkModeState{
    theme: boolean
}
export default class B6_ThemeSwitcher extends Component<{}, isDarkModeState> {
    constructor(props:{}){
        super(props)
        this.state = {
            theme: false
        }
    }

    handleTheme = () =>{
        this.setState((the) => ({theme: !the.theme}))
    }
  render() {
    const {theme} = this.state
    
    return (
      <div className={theme?"dark" : "light"}>
        <h2>
            {theme ? "🌙Chế độ Tối đang bật" : "☀️Chế độ Sáng đang bật"}
        </h2>
        <button onClick={this.handleTheme}>Chuyển theme</button>
      </div>    
    )
  }
}
