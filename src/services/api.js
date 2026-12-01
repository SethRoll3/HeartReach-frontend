import axios from "axios"
import { getToken } from "../utils/auth.js"
import toast from "react-hot-toast";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:2690',
    timeout: 90000
})

// Inyecta el token de autorización en todas las peticiones automáticamente.
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = token;
    }
    return config;
});

export const getUsers = async () => {
    try {
        const response = await apiClient.get('/user/get');
        return response.data.users;
    } catch (error) {
        throw error;
    }
};

export const getAdmins = async () => {
    try {
        const response = await apiClient.get('/user/getAdmins');
        return response.data.users;
    } catch (error) {
        throw error;
    }
};

export const getAdminAssociations = async () => {
    try {
        const response = await apiClient.get('/user/getAdminsAsociation');
        return response.data.users;
    } catch (error) {
        throw error;
    }
};

export const registerRequest = async(user) => {
    try {
        return await apiClient.post('/user/register', user)

    } catch (error) {
        return { error: true, e: error };
    }
}

export const loginRequest = async(userLogin) =>{
    try {
        const response = await apiClient.post('/user/login', userLogin)
        return response
    } catch (error) {
        return { error: true, e: error };
    }
}

export const getOrgs = async() =>{
    try {
        const response = await apiClient.get('/org/get')
        return response.data
    } catch (error) {
        return { error: true, e: error };
    }
}

export const getOrgId = async(orgId) =>{
    console.log(orgId)
    
    try {
        const response = await apiClient.post('/org/search' ,{id:orgId})
        return response.data
    } catch (error) {
        return { error: true, e: error };
    }
}

//Buscar usuario por coincidencia
export const searchUsers = async (query) => {
    try {
        const response = await apiClient.get(`/user/search/users?query=${query}`);
        return response.data;
    } catch (error) {
        console.error("Error searching users:", error);
        throw error;
    }
};

//Buscar organizacion por coincidencia
export const searchOrganizations = async (query) => {
    try {
        const response = await apiClient.get(`/org/search/organizations?query=${query}`);
        return response.data;
    } catch (error) {
        console.error("Error searching organizations:", error);
        throw error;
    }
};

// Obtener mensajes privados antiguos entre usuario y organización
export const getPrivateMessages = async (userId, organizationId) => {
    try {
        const response = await apiClient.post('/user/privateMessages', { user: userId, organization: organizationId });
        return response.data;
    } catch (error) {
        console.error("Error getting private messages:", error);
        throw error;
    }
};

// Obtener mensajes privados antiguos entre dos usuarios
export const getUserMessages = async (sender, receiver) => {
    try {
        const response = await apiClient.post('/user/userMessages', { sender: sender, receiver: receiver });
        return response.data;
    } catch (error) {
        console.error("Error getting user messages:", error);
        throw error;
    }
};

// Enviar mensaje privado entre usuario y organización
export const sendPrivateMessage = async (data) => {
    try {
        const response = await apiClient.post('/user/privateMessages/send', data);
        return response.data;
    } catch (error) {
        console.error("Error sending private message:", error);
        throw error;
    }
};

// Enviar mensaje privado entre dos usuarios
export const sendUserMessage = async (data) => {
    try {
        const response = await apiClient.post('/user/userMessages/send', data);
        return response.data;
    } catch (error) {
        console.error("Error sending user message:", error);
        throw error;
    }
};

// Función para obtener contactos de un usuario
export const getContacts = async () => {
    try {
        const authToken = localStorage.getItem('authToken');
        const response = await apiClient.post('/user/contacts', {}, {
            headers: {
                'Authorization': authToken
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error getting contacts:", error);
        throw error;
    }
};


export const getUser = async () => {
    try {
        const tokenUser = getToken()
        const response = await apiClient.get('/user/getUser', {
            headers: {
                Authorization: tokenUser
            }
        })
        return response
        
    } catch (err) {
        return {
            error: true,
            errorDetails: err
        }
    }
}

export const updateUser = async (userData) => {
    try {
        const response = await apiClient.put('/user/updateProfile', userData, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('authToken')
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
};

//Enviar solicitud 
export const orgRequest = async (data) => {
    console.log(data)
    try {
        const tokenUser = getToken(); 
        const response = await apiClient.post('/org/request', data, {
            headers: {
                'Content-Type': 'application/json',
               'Authorization': tokenUser
            }
        }); 
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

//Obtener tipos de voluntariado
export const getVolunteerTypes = async () => {
    try {
        const response = await apiClient.get('/volu/getTypesOfVolunteering', {
            headers: {
                'Authorization': localStorage.getItem('authToken')
            }
        })
        return response
        
    } catch (error) {
        console.error('Error getting types of volunteer:', error);
        toast.error(error.response?.data?.message);
        throw error;
    }
}

//Registrar voluntariado
export const registerVolunteer = async (data) => {
    console.log(data)
    try {
        const response = await apiClient.post('/volu/registerV', data, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('authToken')
            }
        })
        return response
        
    } catch (error) {
        console.error('Error register volunteer:', error);
        toast.error(error.response?.data?.message);
        throw error;
    }
}

//Listar voluntariados
export const listVolunteers = async () => {
    try {
        const response = await apiClient.get('/volu/listarVolunteering', {
            headers: {
                'Authorization': localStorage.getItem('authToken') // Obtener el token del localStorage
            }
        })
        return response

    } catch (error) {
        console.error('Error buscando los voluntariados', error)
        toast.error(error.response.data.message)
        throw error;

    }
}

//Obtener datos de un voluntariado
export const getVolunteerById = async (id) => {
    try {
        const response = await apiClient.get(`/volu/getVolunteering/${id}`, {
            headers: {
                'Authorization': localStorage.getItem('authToken') // Obtener el token del localStorage
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error buscando el voluntariado', error);
        toast.error(error.response.data.message);
        throw error;
    }
}

//obtener direccion de la latitud y longitud
export const reverseGeocode = async (lat, lng) => {
    try {
        const response = await axios.get(`https://nominatim.openstreetmap.org/reverse`, {
            params: {
                format: 'json',
                lat,
                lon: lng
            }
        });
        return response.data.display_name;
    } catch (error) {
        console.error('Error en la geocodificación inversa', error);
        return null;
    }
};

//Asignarse a un voluntariado
export const assignVolunteer = async (volunteeringId) => {
    console.log(volunteeringId)
    try {
        const response = await apiClient.put('/volu/assignVolunteering', {volunteering: volunteeringId}, {
            headers: {
                'Authorization': localStorage.getItem('authToken')
            }
        })
        console.log(response)  
        toast.success(response.data.message);
        return response.data 
        
    } catch (error) {
        console.error('Error asignandose al voluntariado', error);
        toast.error(error.response.data.message);
        throw error;
        
    }
}




export const registerOrganizationReview = async (reviewData) => {
    try {
        const response = await apiClient.post('/review/newRevew', reviewData, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('authToken')
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error registering organization review:', error);
        throw error;
    }
};


// Reviews de una organización específica
export const getAllReviews = async (orgId) => {
    try {
        const response = await apiClient.post('/review/getOrganizationReviews', { orgId }, {
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        console.error('Error al obtener las reviews:', error);
        throw error; 
    }
};

// Funcion para mostrar todas las revews(esta mal hecho pero bueh)
export const getRevew = async() =>{
    try {
        const response = await apiClient.get('/review/getAllReviews')
        return response.data
    } catch (error) {
        return { error: true, e: error };
    }
}


export const getlistarVolunteeringDisponiblesEnCurso = async (id) => {
    try {
        const response = await apiClient.post('/volu/listarVolunteeringDisponiblesEnCurso', {organizationId:id});
        console.log('API Response:', response.data); 
        return response.data; 
    } catch (error) {
        console.error('Error in API call:', error);
        return { error: true, message: error.message }; 
    }
}

export const getPendingOrgs = async () => {
    try {
        const response = await apiClient.get('/org/get/pending');
        return response.data.organizations;
    } catch (error) {
        console.error('Error getting pending organizations:', error);
        throw error;
    }
};

export const confirmOrganization = async (data) => {
    try {
        return await apiClient.put('/org/confirm', data);
    } catch (error) {
        toast.error('Error al aceptar la organización.');
        throw error;
    }
};

export const rejectOrganization = async (data) => {
    try {
        return await apiClient.put('/org/deny', data);
    } catch (error) {
        toast.error('Error al denegar la organización.');
        throw error;
    }
};

//Editar org
export const editOrganization = async (orgId, orgData) => {
    try {
        const response = await apiClient.put(`/org/update/${orgId}`, orgData)
        return response.data
    } catch (error) {
        return { error: true, e: error };
    }
}

//Salirse de un voluntariado
export const leaveVolunteer = async (volunteering) => {
    console.log(volunteering)
    try {
        const response = await apiClient.put('/volu/backOut', {volunteering},
            {
                headers: {
                    'Authorization': localStorage.getItem('authToken')
                    }})
                    console.log(response)  
                    toast.success(response.data.message);
                    return response.data 
        
    } catch (error) {
        console.error('Error asignandose al voluntariado', error);
        throw error;
    }
}

export const isOn = async(volunteering)=>{
    console.log(volunteering)
    try {
        const response = await apiClient.post('/volu/verifyIfIsOn', {volunteering},
            {
                headers: {
                    'Authorization': localStorage.getItem('authToken')
                    }})
                    console.log(response)  
                    return response.data 
                       
    } catch (error) {
        console.error('Error obteniendo voluntariado', error);
        throw error;
    }
}