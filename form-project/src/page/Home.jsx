import { useState } from "react";
import { setInfo } from "../store/features/infoSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const info = useSelector(state => state.info);

    const [form, setForm] = useState({
        firstName: info.firstNae,
        lastName: info.lastName,
        email: info.email,
        phone: info.phone
    });

    const handleInput = (event) => {
        const { target: {name, value} } = event;
        
        setForm((form) => {
            return {
                ...form,
                [name]: value
            }
        });
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        // salvare i dati dentro il global state, ci serve dispatch
        dispatch(setInfo(form));

        // navigare verso la paghina di conferma
        navigate("/")
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="firstName">First Name</label>
                <div>
                    <input onInput={handleInput} value={form.firstName} type="text" id="firstName" name="firstName"/>
                </div>
            </div>
            <div>
                <label htmlFor="lastName">Last Name</label>
                <div>
                    <input onInput={handleInput} value={form.firstName} type="text" id="lastName" name="lastName"/>
                </div>
            </div>
            <div>
                <label htmlFor="email">E-mail</label>
                <div>
                    <input onInput={handleInput} value={form.firstName} type="email" id="email" name="email"/>
                </div>
            </div>
            <div>
                <label htmlFor="phone">Phone</label>
                <div>
                    <input onInput={handleInput} value={form.firstName} type="tel" id="phone" name="phone"/>
                </div>
            </div>
            <div>
                <button type="submit">Save</button>
            </div>
        </form>
        </>
    )
}

export default Home;