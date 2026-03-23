import axios from "axios";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const MakePaymentComponent = () => {

    const {product} = useLocation().state || {};
    console.log(product);

    const img_url = "https://munga.alwaysdata.net/static/images/";

    let [phone, setPhone] = useState("")
    let [loading, setloading] = useState("")
    let [error, setError] = useState("")
    let [success, setSuccess] = useState("")

    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");
        setloading("Please wait")

        try {
            const data = new FormData()

            data.append("amount", product.product_cost)
            data.append("phone", phone)

            const response = await axios.post("https://munga.alwaysdata.net/api/mpesa_payment",
                data,
            );

            if(response.status === 200) {
                setloading("");
                setSuccess(response.data.message);
                setPhone("");
            }
        } catch (error) {
            setloading("")
            setError(error.message)
        }
    }
    return(
        <div className="row justify-content-center mt-4">
            <h2>LIPA NA MPESA</h2>
            <div className="col-md-3">
                <img src={img_url + product.product_image} alt="" className="rounded img-thumbnail"/>
            </div>

            <div className="col-md-3">
                <h3 className="text-dark">{product.product_name}</h3>
                <h5 className="text-primary">{product.product_category}</h5>
                <p className="text-muted">{product.product_description}</p>
                <h3 className="text-warning">{product.product_cost}</h3>

                <hr />

                <h6 className="text-warning">{loading}</h6>
                <h6 className="text-danger">{error}</h6>
                <h6 className="text-success">{success}</h6>

                <form onSubmit={handleSubmit}>
                    <input 
                    type="text" 
                    className="form-control"
                    placeholder="Enter Amount"
                    readOnly
                    value={product.product_cost}/>

                    <br />

                    <input 
                    type="tel" 
                    className="form-control"
                    placeholder="Enter mpesa No. 2547xxxxxxxx"
                    onChange={(e) => {
                        setPhone(e.target.value)
                    }}/>
                    <br />

                    <button className="btn btn-dark">Pay Now</button>
                </form>
            </div>
        </div>
    )
}
export default MakePaymentComponent;