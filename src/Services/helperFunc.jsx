// import React from 'react'
// import { useState,useEffect } from 'react';

// function helperFunc() {
//   return (
//     <div>



// useEffect(() => {
//     // Fetch the latestPost.json file from the public folder
//     fetch('/postData.json')
//       .then((response) => {
//         console.log({response});
        
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         return response.json();
//       })
//       .then((data) => {
//         console.log("ooooo",data)
//         setNewData((data.latestPost))
//         setLatestData((data.latestPost))
//         setPopularData((data.latestPost))
      
      
//       })
//       .catch((err) => setError(err.message));
//   }, []);
//     </div>
//   )
// }

// export default helperFunc


