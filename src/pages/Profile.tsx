import './css/pages.css'

const Profile = (): JSX.Element => {
  return (
    <div className="custom-height custom-height-small flex flex-col items-center justify-center bg-gray-600 p-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full h-full grid-rows-4 md:grid-rows-3">
        <div className="bg-white p-4 rounded-md h-full md:row-span-1">1</div>
        <div className="bg-white p-4 rounded-md h-full md:col-span-2 md:row-span-2">2, 3, 5, 6</div>
        <div className="bg-white p-4 rounded-md h-full md:row-span-3">4</div>
        <div className="bg-white p-4 rounded-md h-full md:row-span-2">7</div>
        <div className="bg-white p-4 rounded-md h-full md:row-span-2">8</div>
      </div>
    </div>
  );
};

export default Profile; 