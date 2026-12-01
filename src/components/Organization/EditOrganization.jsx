import { useState, useEffect } from "react"
import { NavBar } from "../NavBar/NavBar"
import { Footer } from "../Footer/Footer"
import { Spinner } from "../../assets/spinner/spinner"
import './EditOrganization.css'
import { useParams } from "react-router-dom"
import { FaSave, FaTimes, FaImage, FaBuilding, FaMapMarkerAlt, FaPhone, FaEnvelope, FaInfoCircle } from "react-icons/fa"

export const EditOrganization = () => {
    const [loading, setLoading] = useState(true)
    const { id } = useParams()
    const [imagePreview, setImagePreview] = useState(null)

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 600)
        return () => clearTimeout(timer)
    }, [])

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => setImagePreview(reader.result)
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="edit-org">
            {loading ? (
                <Spinner />
            ) : (
                <>
                    <NavBar />
                    <div className="edit-org__wrapper">
                        <div className="edit-org__card">
                            <div className="edit-org__header">
                                <FaBuilding className="edit-org__header-icon" />
                                <h1>Editar Organización</h1>
                            </div>

                            <form className="edit-org__form" onSubmit={(e) => e.preventDefault()}>
                                <div className="edit-org__form-grid">
                                    <div className="edit-org__field">
                                        <label htmlFor="orgName">
                                            <FaBuilding /> Nombre
                                        </label>
                                        <input id="orgName" type="text" placeholder="Nombre de la organización" />
                                    </div>
                                    <div className="edit-org__field">
                                        <label htmlFor="orgAddress">
                                            <FaMapMarkerAlt /> Dirección
                                        </label>
                                        <input id="orgAddress" type="text" placeholder="Dirección" />
                                    </div>
                                    <div className="edit-org__field">
                                        <label htmlFor="orgPhone">
                                            <FaPhone /> Teléfono
                                        </label>
                                        <input id="orgPhone" type="text" placeholder="Teléfono" />
                                    </div>
                                    <div className="edit-org__field">
                                        <label htmlFor="orgEmail">
                                            <FaEnvelope /> Email
                                        </label>
                                        <input id="orgEmail" type="email" placeholder="Email" />
                                    </div>
                                </div>

                                <div className="edit-org__field edit-org__field--full">
                                    <label htmlFor="orgDesc">
                                        <FaInfoCircle /> Descripción
                                    </label>
                                    <textarea id="orgDesc" rows="3" placeholder="Descripción de la organización" />
                                </div>

                                <div className="edit-org__upload">
                                    <label className="edit-org__upload-label" htmlFor="orgImage">
                                        <FaImage className="edit-org__upload-icon" />
                                        <span>Click to upload image</span>
                                        <input
                                            type="file"
                                            id="orgImage"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                    </label>
                                    {imagePreview && (
                                        <div className="edit-org__preview">
                                            <img src={imagePreview} alt="Preview" />
                                        </div>
                                    )}
                                </div>

                                <div className="edit-org__actions">
                                    <button type="button" className="edit-org__btn edit-org__btn--cancel">
                                        <FaTimes /> Cancelar
                                    </button>
                                    <button type="submit" className="edit-org__btn edit-org__btn--save">
                                        <FaSave /> Guardar
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <Footer />
                </>
            )}
        </div>
    )
}
