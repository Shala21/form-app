import { useSelector } from "react-redux";

const Confirm = () => {
    const info = useSelector(state => state.info);

    return(
        <>
        <div>
            <p>First Name: {info.firstName}</p>
            <p>Last Name: {info.lastName}</p>
            <p>E-mail: {info.email}</p>
            <p>Phone: {info.phone}</p>
        </div>
        <div>
            <p>Dati corretti, prosegui?</p>
            <link to="/">Modifica</link>
            <link to="./Success">Conferma</link>
        </div>
        </>
    )
}

export default Confirm;