import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GetProductsComponent = () => {
    let [products, setProducts] = useState([]);
    let [loading, setloading] = useState("");
    let [error, setError] = useState("");

    // base url for images from server
    const img_url = "https://dmuturi.alwaysdata.net/static/images/"

    let navigator = useNavigate();

    // create function to fetch products from backend
    const GetProducts = async () => {
        setError("");
        setloading("Please wait...");

        try {
            const response = await axios.get("https://dmuturi.alwaysdata.net/api/get_products")
            console.log(response)
            setProducts(response.data)

            if (response.status === 200) {
                setloading("");
            }
        } catch (error) {
            setloading("")
            setError(error.message)
        }
    }

    useEffect(() => {
        GetProducts();
    }, [])
    return (
        <div className="row">
            <h3>Available products</h3>
            <h6 className="text-warning">{loading}</h6>
            <h6 className="text-danger">{error}</h6>

            <div className="row">
                {products.map((product) => (
                    <div className="card col-md-4 shadow">

                    </div>

                ))}
            </div>
        </div>
    )
}
export default GetProductsComponent;