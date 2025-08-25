import { Component } from 'react'

export default class B1_SubjectList extends Component {
    SubjectList:string[] = ["Toán", "Văn", "Anh", "Hoá", "Sinh"];

  render() {
    return (
      <div>
        <h2>📚Danh sách môn học</h2>
        <div>
          {this.SubjectList.map((sub, index) => (
            <div key={index} style={{backgroundColor:"green", border:"1px solid black", width:"200px", height:"30px", marginBottom:"5px", borderRadius:"8px",display:"flex", alignItems:"center", justifyContent:"center"}}>
              {sub} 
            </div>
          ))}
        </div>
      </div>
    )
  }
}
