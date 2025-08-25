import { Component } from 'react'

interface isLoggedInState{
    isLogged:boolean;
}
export default class B2_LoginStatus extends Component<{}, isLoggedInState> {
    constructor(props:{}){
        super(props);
        this.state = {
            isLogged: false
        }
    }

    handleToggle = () => {
        this.setState((pre) => ({
            isLogged: !pre.isLogged 
        }))
    }
  render() {
    const {isLogged} = this.state;
    return (
      <div>
        <h2>Trạng thái đăng nhập</h2>
        <p>
            {isLogged ? "Xin chào, User!" : "Vui lòng đăng nhập để tiếp tục."}
        </p>
        <button onClick={this.handleToggle}>
            {isLogged ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    )
  }
}
