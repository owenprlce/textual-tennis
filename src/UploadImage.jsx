function UploadImage( { setImageUrl }) {


  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const imageUrl = reader.result;
      setImageUrl(imageUrl);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="file-btn relative m-0 h-[60px] w-[60px] bg-white rounded-full shadow-xl">
      <div className="absolute inset-0 flex justify-center items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="000000" viewBox="0 0 256 256"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120ZM68.67,208A64.36,64.36,0,0,1,87.8,182.2a64,64,0,0,1,80.4,0A64.36,64.36,0,0,1,187.33,208ZM208,208h-3.67a79.9,79.9,0,0,0-46.68-50.29,48,48,0,1,0-59.3,0A79.9,79.9,0,0,0,51.67,208H48V48H208V208Z"></path></svg>
      </div>
      
      <input className='z-10 min-w-full w-full opacity-0 h-[60px] rounded-full' type="file" accept="image/*" onChange={handleUpload} />
    </div>
  );
}

export default UploadImage;
