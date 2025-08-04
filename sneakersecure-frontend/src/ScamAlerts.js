import React from 'react';

const shoeScams = [
  // Nike (6 shoes)
  {
    brand: "Nike",
    model: "Jordan 1 High",
    realImg: "https://tse4.mm.bing.net/th/id/OIP.8ugE872AlNOypUpXduHyzgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    fakeImg: "https://th.bing.com/th/id/R.0a79720c21d80721ffea4e98ac5cb350?rik=wihLopqKaU%2fvSg&riu=http%3a%2f%2fimages.solecollector.com%2fcomplex%2fimage%2fupload%2ft_in_content_image%2fhonors-sport-jordan-1_o6iw2a.jpg&ehk=K95Oq6ybSJLF8zsN%2fafc96hXo24s%2fMbKZ2JDlDCyzy8%3d&risl=&pid=ImgRaw&r=0",
    scamNote: "Common fake sneakers use wrong stitching and logo placement.",
  },
  {
    brand: "Nike",
    model: "Jordan 1 Low",
    realImg: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/90d704ea-7732-4a95-a1ee-de579353e339/air-jordan-1-low-shoes-6Q1tFM.png",
    fakeImg: "https://tse4.mm.bing.net/th/id/OIP.hjE2Qx0XroK2F18C9TpIDQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    scamNote: "Check for authentic box labels and material quality.",
  },
  {
    brand: "Nike",
    model: "Jordan 3",
    realImg: "https://www.highsnobiety.com/static-assets/thumbor/g1bSbfYSr7y-WmPwietrPxq-CGo=/680x453/www.highsnobiety.com/static-assets/wp-content/uploads/2023/02/22121519/aj3-reimaged1.jpg",
    fakeImg: "https://www.rep-sneaker.com/file/2023/03/06-3.png",
    scamNote: "Fakes often have poor sole patterns and coloring.",
  },
  {
    brand: "Nike",
    model: "Jordan 11",
    realImg: "https://i0.wp.com/uadrip.com/wp-content/uploads/2023/03/Air-Jordan-11-Retro-Playoffs-2019-Product.webp?fit=1200%2C857&ssl=1",
    fakeImg: "https://www.sneakerfiles.com/wp-content/uploads/2010/02/air-jordan-11-fake-7.jpg",
    scamNote: "Patina and shine on patent leather differ on fakes.",
  },
  {
    brand: "Nike",
    model: "Nike Dunks",
    realImg: "https://sneakernews.com/wp-content/uploads/2023/01/nike-dunk-low-brown-sail-DD1503-124-5.jpg?w=1140",
    fakeImg: "https://media-photos.depop.com/b1/5612991/1869475856_5f2a5374ed284392bbf8230177493a4b/P0.jpg",
    scamNote: "Verify tag details and stitching closely.",
  },
  {
    brand: "Nike",
    model: "Jordan 4",
    realImg: "https://2app.kicksonfire.com/kofapp/upload/events_images/ipad_air-jordan-4-rare-air-0.png",
    fakeImg: "https://media.karousell.com/media/photos/products/2022/11/7/air_jordan_4_black_canvas_1667837140_2ef1376f_progressive.jpg",
    scamNote: "Common fake Jordan 4s use wrong mesh materials.",
  },

  // Converse (2 shoes)
  {
    brand: "Converse",
    model: "Chuck Taylor All-Star",
    realImg: "https://www.westendwell.ca/wp-content/uploads/2021/07/pink20converse-940djy.jpg",
    fakeImg: "https://preview.redd.it/qiyc2w23pgq91.jpg?width=1080&crop=smart&auto=webp&s=f65be703af4350d85d67bca182fc72254cb11eea",
    scamNote: "Look for authentic rubber toe caps and sole stamps.",
  },

  // Adidas (4 shoes)
  {
    brand: "Adidas",
    model: "Campus 00s",
    realImg: "https://media.endclothing.com/media/catalog/product/0/8/08-05-24-LS_HQ8708_1_1.jpg",
    fakeImg: "https://images.51microshop.com/12970/product/20231010/adidas_Campus_00s_Core_Black_HQ8708_1696932585091_3.jpg_w1728.jpg",
    scamNote: "Check the suede texture and logo embossing.",
  },
  {
    brand: "Adidas",
    model: "Samba",
    realImg: "data:image/webp;base64,UklGRmYOAABXRUJQVlA4IFoOAAAQXgCdASqsAQABPp1OoEwlpCMipVKJaLATiWlu+ExdT/bEgqepCqQ6h7Dtvk1dc1z4W4d9if6Z2A2DP7Xc9dk8ycIYy0fydkmPJ+Fj9zGg5J3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d09NQLhPyTu7u7u7u7p14nY97OjogqPEwYsToFwn5J3d3TuBs8IPXI50sYRQPg9ZhUXl3gG9oveiR8knCWdJIuhpdA77JiZqQAsvuVgZb49bko0QNOzak1heDjrKJIxwp6U0Vjtr/1BOQtSwjbF53d3dasptGpfu/Mt5l3WoC4X/7YeUPeloIQOgqK0SRuFIJY2ddVTNVVMd7GIWDPz0oPD98Y+gDJ6b8zCeBOT05Lih7t/6MGKZzPbx4k5I9j7Z1/mxLTV83MqeI1taq83/9+LNPHg55rlimQBM+II+rnG35TuAMcVeMHkk/nllavUt843hOlaGbO8NK4RsFKpCAZi2AcQUyF6xLuAjaT+KyYQBiRA87XMZHpYoOXKHVclPwRkt7arSqbYS1Tb+TSfXtXe+G0Zu8E7ey6jqbjERJuEA+bq0Qtt5DvlrV/r3Ir8/WT+99juSvi2csuXYEfyZBL2ETtkbKzb4iQRfRF1Tr5H5LLfqJ49wKhOHykHQ4bD878+2HOut96ia+0JUC1cd8H4j1V5cZROJS8m2lAN6D2RZYqVx7EpZdjS/bONQ71VXwTigOe9SUMbPClprsI5l3cqYAJsxc/xitwSD+T4v9VTkmBEGT8eEz/mANujadhoHkPguBLwu/7PsXHvfriCm5OLo2Da39SDiy1JNJiUKhgc1hv3dUPELcz4m9N/EQKDooLJ9NDsSKlpMuEn+JHCQH9meFyxCpvsSd2ilwtz1M7EUm2YoryLTUZxlsEgu/yzMvPJQ2shnZB/uLiez+6l06SRhQDzwnHwSQZckN8y1p0C4T8k7u7u7u7u7u7u7mAAD+/xEQAAAAAAAAAADA3wWWAAE8Sk0p2bFVG53CecqNsjd6XidJPK+/lhOMgotbK34IEiYeutnkr/uDGIiFs/mlmprnNkmi64wsEgAGjePULVX2uEOkMZHpG/kFxjec0YpaM2tyvC5s228AQb7EuKh/MeQ4O9kWPJD66Y3vYDZ0Sf5Z65Ct9CGphs6hmOCwhu8pW/3mwtemIOVD/a9ljVbMicQw/LwFBHEZaAUuqxcHTV0CsXNAJuvsbdh0M3iM6FI6QhDFY8TjcAU77jhSZfFKDvZ6zi2AtujS9sCqSqLwJQgvzRKeC/69jmo9QtQi+1Cc6fniP/L82MD+BKVuJ+IyXhnl+JNv8eIQFPXWG6xeyVgmRRZBD3fHpoL5EZ8YRVIaRV0BlhUH2pVaWV4YrgGWXs/mXegPsaxKYlZlsTWGgLeO48VSyYS98qCUmmkFv9cFqpBL4uiaxKsvgpMbSscAszfd/40gm0jl0rbE6EzK6+rX5uOooH0ZQpbvR/Dxj2v9yKJWDkedohZTtfTzgcij6dELY7O4Kp/z2oNd3SYheBLOL3GSF3cRryMRLknnaL+4/eYB6DuNNs8WNJSlSJX+NmAQmQXzxo5ei1dCmyvZoR49vCoLeD8yY5KoGTpAZMuRD0RzzXir+5O7tutOxp0umrgE8gRczvZaLkBXsiElIYIYWrmj3l9ifh3jOjXPOK5Y5hy9sA9BSP+RhMbjppzm9SFXcvVrzzjiKgUYYJIBgIz0CMT5n3/1FETlavUd+JNpLRKYnuCR3hMvwilu7EMkaKxtRiZMZ+diKG/vLQaWtwNIAD+cCCSnROUefzaxVb/5nJOrYAhyWPkgBiLhEB53pBQ7y6+ZB0vKUkd/ppB1qGUPipoNUh09d6UcxFrIOBF9XTfoRuD1LC4qDz5eSXcF7X95LG0AGzJIKV2t5bkF4+d8RJre0acUawyJt2F1jRrT8YZqbSGRuuNsgLM2MS1VNvEoIj1iYtMuucrXrI755/XQeu9eFmAX+6Aa+STXnNzd4dc+SiS/+H6YzmMfxyNMtoryR1k9YKPDeBHucu8r2CCpYPI0TSSVOI10YFLu/sfY0DMXrftt76/qb0jPGMZbYaas4e99RtW7KklmnBwoD7E/z0qx1NsCHy8f92VKXLAlNGiMdJ2Iv8fGf43gVRxN9ggY4tRha+ibsu2m8UwtclnNCj79krZi8bIKrqNNbgIcwc1E2F3Rp01wYxfhvOmYNb1+E/tnK7udCn6cDG2kKSqJEGPISTJWdiyh8AQHzl5D5tYKluLlw1tXWmmr6zrRyMDenXTZ8INBKLNXydQXFrxnYP6FwMuGQ87Pb5NVSivGuX7mNmNU3kc+14xcC42h9H5291arGigWLQd4vqozgzhGppS3LOFHqAqDG/eoSGxsn57ubAa/X1LkohnJ0em0FrnssjDcVw2AO+O6Eo0AWuqXl5xvgQocpr2eecYN9fKvpRS5xCXx1jHhfHho7lEvVLQxz4oGEWnKkVlvxPsp2kYXGTZtGQsfActPZQYYMCLL1bnqcGTMn5vGbK7hQeIPTAS+8dV6aZS178K/6r7JxJodz4KxDZVTX1/N4sfbivfxvkKdjBIph4Lfmt9jTHb9RMDLMRD23iu2HQBb+dimYkN2Vw9ieu0U2lVakuxDZhfSP9xTlp58px9zg1NYqDzntuqlw6jq4MkVhDpAmOk7wkRmM+LMkSQ4OjX1ewts5fC4DCJ0M/GbY6gWv5gXsOPZCPIUkpMUktoXcWS+YvKUMc2a4uOfN0zkpdHQ9luLlm8EtHXCZ55l688/qNR6KNu9DDWz/EzWsvKnJK+oRUMSHt31qVoYFyrURzixQo8ZeNXgEvj+hEGEA66DQ/1LqzccyrXVTp4Kn2nbtGdbOxPgAANvKrqX6k2/JYtpJPCtCYtH4/S6Y/TnKPfDEw81TUnAyKEocn8/S1IfP9YNECvbcO64qkN7GHDTSuJRNSFoc4WzTRfSuBGn9WZZil/saLu/FpBTaqFriUcTRF1qawBNOJtF5FB+kjSQ1Y2cC2CEg7/G8IzLwQHZcfnoQ8l24RZWccLSiOUmmAlBL7sr1leL+1uGzbzmStp5r7KxWQdLV5QABbuY5SWJ76YqgnX7lCm2gZdlnAH4x6lqxAuHD1Owma6wkMNtLsiGoW2BVQdMEMDTpGCHvXG9fzpQnQDFRBGU0LrO+e/BZIt0KCame27G/ri/eFRylRqMapPZs+b895+pE0x/p9YB8FysRZLv5rNzWKJKb11cmsl2KzkRVmeH7D0ogwxUQh68BibQe6W0CC9k+txhPsXAo0Q9bPe3Xd7JsZfKkE/o1KJPbujsBQEVfRDaVe53RMbmB19WUDv6qJzMcU3OlDzMZ23D4pn1+I7c55nO2FuvcbRno8gT5A4BgRI38iq9QLCdhSuRvXl+axylzc5p2cL87YnPYB80K8SGIvsWRc1TTkb+q1T6NdLNB0b9sXzXWOAE1mNk/+YYlkMm3pfrZptR58nSF7WBDPBIwuC28OjxbOvPYGsKUfqwgKYxXYMdAqFbq1QviySxcDLISzWPOrsC8Ak6mncvT5EAkHzrfGM9wmaPgTnkNA/q9T3jJjYnmT1MWb0YaKbkZsJiUDxPLZN9dtk114FwkiqXKlE91yWRgcvxdOFBuNggXmKAiaiPylPuCwUnSaluDjlpsA4XMnsZ/GVM9IFI9/W5CGhTF7utcBfqkWeLxy7D4i6uT+UcmUp9380th2WfMoIj6YYWCL+GyaZEdv9G67sgVCLxZ+X1NNH72aTLps9OLrM7hqOQj4A42tqHKnD/jq213sMwASK7At3eRbI3RImneAP59Bx3iXjV8uSjj3rB9Zlz0RMieL+elV5V5U9QqMFdvUpXkVsPnt1WZwadAINoTyyJMiB3xz2OSzJ3fi1kFJ7YF3j7qhYzXhM3B3iWlac4oQjl+qA9l76DhcpdiQR9qdBod1RAFHW3+jSSkHBTwUjovI+/O83J/6OE/Xz2UCohMVrEEGS6RRhvWC4rtHX64M7ZbfX4+KxtW8mOHfscRHB+JVCkpTOYYK3yrnD+eo178wiUlSw+GoqJlIGGIUoQ+Pjnab12hd0HEpHOy2wIaRr5O6xMiB3O+Bgv6qLICmOLQq6k80RegHWDb/exk2XghP2pEIrZicW6VfQNJnFb3r2eR+NoIMTpVgdPcXpYavjCDpoM49ZjmDx4NrjyflfM2yOKgS/JNEiPTmOAGFwaqN81u9ZvWyjGQsX8PKkwhgLkt/moMIF7V5ZnZxT3qhOf/Q3SdpP/CTfiToL35sHKFnhVHTZh0dtjXnoAarAHO2M0meei+2VQJnBT2trhcaRQYoz3KnskV2Siwsk7TFEIufyUCZhbdCChw/bGaMR85Ls/HUQ6D+XysNV0/CBf5PO+U9Tyqo4TramnRc7OXWlx3Q+5a4vHaj6agOibmW5g/qwhhBzNlFILX10nfSaTUPtILELIJpyYQEoDtiR1++10qr0jG0nHWe4gLDn+EW0DiQ5TgMzG9vqwJ8N/JgucdipbMUgoLDUFyeh4IpqdzhlahOYRnAnBy/6GZepv8vtoh+zeg1I730iOuQfzlSpuJnHqYXDlHM7/VOO5B/2BFz10g7kaN8EYTWOhc4GGECQdcWupvcdjhzPYQs8RBzOXHfEvxGFAdUCjuPmSia80sn/UQY5Oavx2NW5uf7KrWHWTi4rAr3w/lF1iWJpA6gGUlKYRlSoTB9bxL40mqR7iPQGv42+CRBRUuwS4O4jrqkYZ651QlmNLAaygbrt2slFfIMLT5qlF+NxyHj3Q4Vl8OlFOWh66IPdIqAdRqd4b2TY14jmZMmXirMySPU+fdFxPW9/bPsAAFLor0vgACtiAAAAAAA==",
    fakeImg: "https://cdn.poizon.com/pro-img/cut-img/20240202/3a50c2e77bd8426ebb46405f6f3863d3.jpg?x-oss-process=image/format,webp",
    scamNote: "Look for correct sole patterns and lining quality.",
  },
  {
    brand: "Adidas",
    model: "Superstar",
    realImg: "https://i.pinimg.com/originals/17/4a/ea/174aeaad7f2fd372b653a6843240a0d1.jpg",
    fakeImg: "https://i.ytimg.com/vi/U_o-f9usLdc/maxresdefault.jpg",
    scamNote: "Fake Superstars have incorrect shell toe shapes.",
  },
  {
    brand: "Adidas",
    model: "Yeezy",
    realImg: "data:image/webp;base64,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",
    fakeImg: "https://images.solecollector.com/complex/images/c_crop,h_633,w_1173,x_986,y_4673/c_fill,dpr_2.0,f_auto,fl_lossy,q_auto,w_680/dqrbq81ju65dwnhym2lh/stormzy-wearing-fake-adidas-yeezy-boosts",
    scamNote: "Boost sole texture and pattern is a giveaway.",
  },

  // Puma (2 shoes)
  {
    brand: "Puma",
    model: "Suede Classic",
    realImg: "https://i.pinimg.com/originals/96/3d/1b/963d1b7f691adc685828530ba9e192a3.jpg",
    fakeImg: "https://i.pinimg.com/originals/c2/c2/c5/c2c2c5766817f61f581d1748fe021d47.jpg",
    scamNote: "Fake ones have off color and poor suede feel.",
  },
  

];

function ScamAlerts() {
  return (
    <div style={styles.container}>
      <h2>Fake vs Real Sneaker Scam Alerts</h2>
      {shoeScams.map((shoe, idx) => (
        <div key={idx} style={styles.card}>
          <h3>{shoe.brand} - {shoe.model}</h3>
          <div style={styles.images}>
            <div style={styles.imageBox}>
              <p><strong>Real</strong></p>
              <img src={shoe.realImg} alt={`${shoe.brand} ${shoe.model} real`} style={styles.image} />
            </div>
            <div style={styles.imageBox}>
              <p><strong>Fake</strong></p>
              <img src={shoe.fakeImg} alt={`${shoe.brand} ${shoe.model} fake`} style={styles.image} />
            </div>
          </div>
          <p style={styles.note}><em>{shoe.scamNote}</em></p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '900px',
    margin: 'auto',
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    background: '#fce4ec',
    borderRadius: '10px',
    padding: '15px',
    marginBottom: '30px',
  },
  images: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
  },
  imageBox: {
    flex: 1,
    textAlign: 'center',
  },
  image: {
    maxWidth: '100%',
    borderRadius: '8px',
    maxHeight: '200px',
    objectFit: 'contain',
  },
  note: {
    marginTop: '10px',
    color: '#880e4f',
    fontStyle: 'italic',
    textAlign: 'center',
  },
};

export default ScamAlerts;
