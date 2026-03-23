import { useState } from "react";
import axios from "axios";

const AddProductComponent = () => {
    let [product_name, setProductName] = useState("");
    let [product_description, setProductDescription] = useState("");
    let [product_cost, setProductCost] = useState("");
    let [product_category, setProductCategory] = useState("");
    let [product_image, setProductImage] = useState("");
    let [loading, setloading] = useState("");
    let [error, seterror] = useState("");
    let [success, setsuccess] = useState("");


    const handlesubmit = async (e) => {
        e.preventDefault()
        seterror("")
        setsuccess("")
        setloading("Please wait...")
        try {
            const product_data = new FormData()
            product_data.append("product_name", product_name)
            product_data.append("product_cost", product_cost)
            product_data.append("product_category", product_category)
            product_data.append("product_description", product_description)
            product_data.append("product_image", product_image)
            const response = await axios.post("http://dmuturi.alwaysdata.net/api/add_products", product_data)
            console.log(response);

            if (response.status === 200) {
                setloading("")
                setsuccess(response.data.message)
                //clear form
                setProductDescription("")
                setProductCategory("")
                setProductCost("")
                setProductImage("")
                setProductName("")
            }

        } catch (error) {
            setsuccess("")
            setloading("")
            seterror(error.message)

        }
    }
    return (
        <div className="row justify-content-center my-3">
            <div className="col-md-6 card shadow p-4">
                <h2>Add product</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handlesubmit}>
                    <input type="text"
                        className="form-control"
                        required
                        placeholder="Enter product name"
                        value={product_name}
                        onChange={(e) => { setProductName(e.target.value) }} />
                    <br />
                    <input type="number"
                        className="form-control"
                        required
                        placeholder="Enter product cost"
                        value={product_cost}
                        onChange={(e) => { setProductCost(e.target.value) }} />
                    <br />
                    <select className="form-select"
                        required
                        onChange={(e) => { setProductCategory(e.target.value) }}>
                        <option value="">select category</option>
                        <option value="televisions">TVs</option>
                        <option value="phones">Phones</option>
                        <option value="laptops">Laptops</option>
                        <option value="accessories">Accessories</option>
                    </select>
                    <br />
                    <textarea
                        required
                        value={product_description}
                        onChange={(e) => { setProductDescription(e.target.value) }}
                        rows="7"
                        className="form-control"></textarea>
                    <br />

                    <label htmlFor="" className="form-label">
                        Product Image
                    </label>
                    <input type="file"
                        accept="image/*"
                        onChange={(e) => { setProductImage(e.target.files[0]); }}
                        required
                        className="form-control" />
                    <br />
                    <button className="btn btn-dark">Add product</button>
                </form>
            </div>

        </div>
    )
}
export default AddProductComponent;





