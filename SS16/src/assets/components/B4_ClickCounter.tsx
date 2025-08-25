import { Component } from 'react'

interface ClickCount{
    count: number;
}
export default class B4_ClickCounter extends Component<{}, ClickCount> {
    constructor(props:{}){
        super(props);
        this.state = {
            count: 0
        }
    }
    handleClick = (e: React.MouseEvent<HTMLButtonElement>)=>{
        e.preventDefault();
        this.setState((preState) =>({
            count: preState.count + 1,
        }));
    }
  render() {
    return (
      <div>
        <p>{this.state.count    }</p>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    )
  }
}
