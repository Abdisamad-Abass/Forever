import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Verify = () => {
    const { navigate, token, setCartItem, backendUrl } = useContext(ShopContext)
    const [searchParams] = useSearchParams()

    const success = searchParams.get('success')
    const orderId = searchParams.get('orderId')

    useEffect(() => {
        const verifyPayment = async () => {
            if (!token || !orderId || success === null) return;

            try {
                const response = await axios.post(
                    `${backendUrl}/api/order/verifyStripe`,
                    { success, orderId },
                    { headers: { token } }
                )
                if (response.data.success) {
                    setCartItem({})
                    navigate('/orders')
                } else {
                    navigate('/cart')
                }
            } catch (error) {
                console.log(error)
                toast.error(error.response?.data?.message || error.message)
            }
        }

        verifyPayment()
    }, [token, success, orderId, backendUrl, navigate, setCartItem])

    return <div>Verifying your payment...</div>
}

export default Verify
