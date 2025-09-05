import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

// eslint-disable-next-line react/prop-types
const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext)

  return (
    <Link to={`/product/${id}`} className="text-gray-700">
      <div className="group border rounded-2xl p-6 bg-white shadow-md hover:shadow-xl transition-all duration-300 h-[400px] flex flex-col items-center justify-between cursor-pointer hover:ring-2 hover:ring-blue-400">
        
        {/* Image wrapper with consistent height */}
        <div className="flex items-center justify-center w-full overflow-hidden h-72">
          <img
            src={image[0]}
            alt={name}
            className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Product Name and Price */}
        <div className="w-full mt-6 text-center">
          <p className="mb-1 text-base font-semibold sm:text-lg">{name}</p>
          <p className="text-sm font-medium text-gray-700 sm:text-base">
            {currency}{price}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem
