import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:6000',
    timeout: 5000
})

export default api