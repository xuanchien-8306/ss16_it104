import React, { Component, type FormEvent } from 'react'

interface UserForm{
    names: string,
    email:string,
    age: number,
    message:string,
}
export default class B5_UserForm extends Component<{}, UserForm> {
    constructor(props:{}){
        super(props);
        this.state = {
            names:'',
            email:'',
            age: 0,
            message: '',
        }
    }

    handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ names: e.target.value });
    };

    handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ email: e.target.value });
    };

    handleChangeAge = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ age: Number(e.target.value) });
    };

    handleSubmitDelete = () => {
        this.setState({
            names: "",
            email: "",
            age: 0,
            message: "",
        })
    }

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const {names,email, age} = this.state;
        
        if(!email.includes("@")){
            this.setState({message: "Email không hợp lệ"})
        }else if(age < 0){
            this.setState({message: "Tuổi không được âm"})
        }else{
            this.setState({message: `Thông tin đã đăng ký:\nHọ tên: ${names}\nEmail: ${email}\nTuổi: ${age}`})
        }
    }
    
  render() {
    return (
      <div>
        <h3>Nhập thông tin người dùng</h3>
        <form action="" onSubmit={this.handleSubmit}>
            <input type="text" placeholder='Họ tên' value={this.state.names} onChange={this.handleChangeName}/><br />
            <input type="text" placeholder='Email' value={this.state.email} onChange={this.handleChangeEmail}/><br />
            <input type="number" placeholder='Tuổi' value={this.state.age} onChange={this.handleChangeAge}/>
            <div>
                <button type='submit'>Gửi</button>
                <button type='button' onClick={this.handleSubmitDelete}>Xoá tất cả</button>
            </div>
        </form>
        {this.state.message && (
            <pre>
                {this.state.message}
            </pre>
        )}
      </div>
    )
  }
}
