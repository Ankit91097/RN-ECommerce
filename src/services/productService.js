const { default: axiosInstance } = require('../api/axiosInstance');

exports.getProducts = async () => {
  try {
    const response = await axiosInstance.get('/products');
    return response;
  } catch (error) {
    console.log('error', error);
  }
};
