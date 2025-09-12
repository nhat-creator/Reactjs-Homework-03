export default function Shoe(props) {
  return (
    <div>
      <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm">
        <a href="#">
          <img
            className="rounded-t-lg"
            src={props.dataPhone.image}
            alt={props.dataPhone.name}
            width={800}
          />
        </a>
        <div className="p-5">
          <a href="#">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
              {props.dataPhone.name}
            </h5>
          </a>
          <div className="flex">
            <button
              type="button"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none"
              onClick={() => props.handleDataFromShoe(props.dataPhone)}
            >
              Chi tiết
            </button>
            <button
              type="button"
              className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
              onClick={() => props.handleAddFromShoe(props.dataPhone)}
            >
              Thêm sản phẩm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
