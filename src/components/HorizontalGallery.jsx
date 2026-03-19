function HorizontalGallery({ images }) {
  return (
    <div className="overflow-x-scroll flex gap-8 py-10 px-6 snap-x snap-mandatory">
      {images.map((img, index) => (
        <div
          key={index}
          className="min-w-[300px] md:min-w-[500px] snap-center"
        >
          <img
            src={img}
            alt={`Lolobo gallery ${index + 1}`}
            className="rounded-xl object-cover w-full h-[350px] hover:scale-105 transition-transform duration-500"
          />
        </div>
      ))}
    </div>
  );
}

export default HorizontalGallery;
