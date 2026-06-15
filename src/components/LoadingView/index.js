import Loader from 'react-loader-spinner'
import './index.css'

const LoadingView = () => (
  <div className="loading-view">
    <Loader type="Oval" color="#F7931E" height={53.33} width={53.33} />
  </div>
)

export default LoadingView
