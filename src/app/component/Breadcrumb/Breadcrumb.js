import Link from "next/link";

function Breadcrumb({navData}) {

    return <>
    
    <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
            <li className="breadcrumb-item active" aria-current="page">
                 <Link className="" href="/" >Home</Link>
            </li>
            {navData!==undefined && (
            <li  className="breadcrumb-item active" aria-current="page">
                 <Link className="" href={`/${navData[0].path}`} >{navData[0].displayText}</Link>
            </li>)
            }
        </ol>
    </nav >
    </>

        }
export default Breadcrumb;