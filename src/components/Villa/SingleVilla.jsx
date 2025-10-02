import React from "react";
import { useParams } from "react-router-dom";
import { villas } from "../../villas";

const SingleVilla = () => {
  const { id } = useParams();
  const numericId = Number(id);
  const filteredVilla = villas.filter((villa) => villa.id === numericId)[0];

  return (
    <>
      <section
        id="singleVilla"
        className="w-full px-5 py-[150px] bg-[linear-gradient(176deg,#6868688c,transparent)] max-[960px]:pb-[35px]"
      >
        <div className="max-w-[1500px] min-w-[1500px] mx-auto max-[1520px]:min-w-full">
          <h3 className="text-left text-white">{filteredVilla.name}</h3>

          {/* IMAGES */}
          {/* IMAGES */}
          <div className="flex gap-[15px] h-[500px] !mt-[20px] max-[960px]:flex-col max-[960px]:h-[800px]">
            <div className="flex-1 h-full flex overflow-hidden gap-[15px]">
              <img
                src={filteredVilla.image}
                alt={filteredVilla.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 h-full flex overflow-hidden gap-[15px] flex-col">
              <div className="flex gap-[15px] flex-1">
                <img
                  src="/landing.jpg"
                  alt="villa"
                  className="flex-1 object-cover"
                />
                <img
                  src="/people.jpg"
                  alt="villa"
                  className="flex-1 object-cover"
                />
              </div>
              <div className="flex gap-[15px] flex-1">
                <img
                  src="/people2.jpg"
                  alt="villa"
                  className="flex-1 object-cover"
                />
                <img
                  src="/villa10.jpg"
                  alt="villa"
                  className="flex-1 object-cover"
                />
              </div>
            </div>
          </div>

          <h4 className="text-left text-[#111] !my-[30px]">
            {filteredVilla.location}
          </h4>

          <p>
            {filteredVilla.bathrooms} Bedrooms / {filteredVilla.guests} Guests /{" "}
            {filteredVilla.bathrooms} Bathrooms / {filteredVilla.squareMeter}{" "}
            Area
          </p>

          {/* CHECKIN / CHECKOUT */}
          <div className="flex gap-5 !my-[30px]">
            <h5>
              Check In: <span className="font-light">9:00 AM</span>
            </h5>
            <h5>
              Check Out <span className="font-light">11:00 PM</span>
            </h5>
          </div>

          {/* LOCATION */}
          <div className="location">
            <h4 className="text-left text-[#111] !my-[30px]">LOCATION</h4>
            <iframe
              src=" "
              className="w-full h-[400px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default SingleVilla;
