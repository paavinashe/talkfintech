import React from 'react'
import { useEffect,useState } from 'react';
import axios from 'axios';
import { webPath } from '../apiconfig';
function AdvertiseComp() {


    
  const [advertisementData, setAdvertisementData] = useState([]);
  useEffect(() => {
    const fetchAdvertisementData = async () => {
      try {
        const response = await axios.get(
          `https://app-node-talkfintech.ondotmail.com:3015/api/advertisement/get_active`
        );
        setAdvertisementData(response.data);
     
      } catch (error) {
        console.error("Error fetching advertisement data:", error);
      }
    };

    fetchAdvertisementData();
  }, []);

 
  return (
    <div className="container container-max ">
          <div className="row mt-5 spaceincontentbottm">
            <div className="col-md-12 mb-2 borderB">
              <div>
                {advertisementData && advertisementData.length > 0 && (
                  <a href={`${advertisementData[2]?.dest_url}`} target='_blank'>
                    {" "}
                    <img
                      style={{ width: "100%" }}
                      src={`${webPath}${advertisementData[2]?.banner_img}`}
                      alt={advertisementData[2]?.banner_name}
                      aria-label={advertisementData[2].banner_name}
                      loading="lazy"
                    />{" "}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
  )
}

export default AdvertiseComp