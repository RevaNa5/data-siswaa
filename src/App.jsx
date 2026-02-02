import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./style.css";

function Greeting (){
    return (
        <div className="tittle">
            <h1>Data Siswa</h1>
            <p>Card React Sederhana</p>
        </div>
    );
}

//props
function Biodata(props){
    return (
        <div className="card">
            <h2>{props.nama}</h2>
            <p>
                <strong>NISN:</strong> {props.nisn}
            </p>
            <p>
                <strong>Kelas:</strong> {props.kelas}
            </p>
            </div>
    );
}

function Footer(props){
    return(<p>{props.tahun}</p>)
}

function App() {

  const [showModal, setState] = useState(false);

    const murid=[
        {nama:"Willy",nisn:"1234567890",kelas:"XI PPLG 1"},
        {nama:"Budi",nisn:"0987654321",kelas:"XI PPLG 2"},
        {nama:"Siti",nisn:"1122334455",kelas:"X PPLG 1"},
    ]

    return (
        <>
        <Header/>

        <div className="action-bar">
            <button className="btn btn-add">+ Tambah Siswa</button>
        </div>

        <div className="card-container">
            {murid.map((isi, idx)=>(
                <Biodata key={idx} nama={isi.nama} nisn={isi.nisn} kelas={isi.kelas}/>
            ))}
        </div>

            {showModal && (
                <div>
                  <h3>Form Tambah</h3>
                </div>
            )}

        <Footer tahun="2026"/>
        </>
    );
}


