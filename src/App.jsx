
import { useEffect } from 'react';
import Prayer from './assets/component/prayer.jsx';
import { useState } from 'react';
function App() {

  const[prayerTimes, setPrayerTimes] = useState({});
  const[DateTime, setDateTime] = useState("");
  const[City, setCity] = useState("Cairo");

  
  const cities = [
    { name : "القاهره" , value : "cairo" },
    { name : "الاسكندريه" , value : "alexandria"},
    { name : "الجيزه" , value : "giza" },
    { name : "المنصوره" , value : "mansoura" },
    { name : "السويس" , value : "suez" },
    { name : "الاسماعيليه" , value : "ismailia"},
    { name : "بورسعيد" , value : "portsaid" },
    { name : "الاقصر" , value : "luxor" },
    { name : "اسوان" , value : "aswan" },
    { name : "شرم الشيخ" , value : "sharm" },
    { name : "الغردقه" , value : "hurghada" },
    { name : "الفيوم" , value : "fayoum" },
    { name : "المنيا" , value : "minya" },
    { name : "اسيوط" , value : "assuit" },
    { name : "سوهاج" , value : "sohag" },
    { name : "قنا" , value : "qena" },
    { name : "الشرقيه" , value : "sharqia" },
    { name : "الغربيه" , value : "gharbia" },
    { name : "الدقهليه" , value : "dakahlia" },
    { name : "البحيره" , value : "beheira" },
    { name : "المنوفيه" , value : "monufia" },
    { name : "كفر الشيخ" , value : "kafr el sheikh" },
    { name : "دمياط" , value : "damietta" },
    { name : "بني سويف" , value : "bani suef" },
    { name : "الوادى الجديد" , value : "new valley" },
    { name : "مطروح" , value : "matrouh" },
    { name : "جنوب سيناء" , value : "south sinai" },
    { name : "شمال سيناء" , value : "north sinai" }
  ]

    console.log(City)

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=Eg&country=${City}`);
        const data_prayer = await response.json();

        setPrayerTimes(data_prayer.data.timings);
        setDateTime(data_prayer.data.date.gregorian.date);

        console.log(data_prayer.data.timings);
        console.log(data_prayer.data);
        console.log(data_prayer.data.date.gregorian.date);
      }
       catch (error) {
        console.error(error);
      }
    }
    fetchPrayerTimes();
  },[City])


  const formatTime = (time) => {
    if(!time) 
      return "00:00"

    let[hours, minutes] = time.split(':');
    const pard = hours >=12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // Convert to 12-hour format
    return `${hours}:${minutes < 10 ?  minutes : minutes} ${pard}`;

  }

  return (
    <>
      <section>
        <div className="container">
          <div className="top_sec">
            <div className="city">
              <h3>المدينه</h3>
              <select name="" id="" onChange={(e) => setCity(e.target.value)}>
                {cities.map((city) => (
                  <option key={city.value} value={city.value}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="date">
              <h3>التاريخ</h3>
              <h4>{DateTime}</h4>
            </div>
          </div>
          <Prayer name="الفجر" time={formatTime(prayerTimes.Fajr)}/>
          <Prayer  name="الظهر"time={formatTime(prayerTimes.Dhuhr)}/>
          <Prayer name="العصر"time={formatTime(prayerTimes.Asr)}/>
          <Prayer name="المغرب"time={formatTime(prayerTimes.Maghrib)}/>
          <Prayer name="العشاء"time={formatTime(prayerTimes.Isha)} />
        </div>
      </section>
    </>
  )
}

export default App
