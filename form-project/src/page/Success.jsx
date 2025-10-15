import { useDispatch } from "react-redux"
import { clearInfo } from "../store/features/infoSlice";
import { useNavigate } from "react-router-dom";

const Success = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleBack = () => {
        // resettiamo i dati dentro il globval state
        dispatch(clearInfo());
        // navighiamo verso il form
        navigate("/");
    }
    return (
        <div>
            <p>Dati registrati</p>
            <button onClick={handleBack}>Torna alla Home</button>
        </div>
    )
}

export default Success;