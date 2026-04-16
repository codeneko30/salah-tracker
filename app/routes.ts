import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    
   route("/","routes/splash-screen.tsx"),



   route("test","routes/test.tsx"),
   route("test2","routes/test2.tsx"),

   route('city','routes/city-selection.tsx'),
   route("location","routes/location-permission.tsx"),
   route('calculation','routes/calculation.tsx'),
   route('home','routes/home.tsx'),
   route('qibla','routes/qibla.tsx'),
   route('azan-voice','routes/azan-voice.tsx'),
   route("create","routes/create.tsx"),
   route('ifter','routes/ifter-dua.tsx'),
   route('reminder-list','routes/reminder-list.tsx'),
   route('settings-main','routes/settings-main.tsx'),
   route('settings','routes/settings.tsx'),
   route('monthly-prayer','routes/monthly-prayer.tsx'),
   route('prayer-home','routes/prayer-home.tsx'),
   route('prayer-notification','routes/prayer-notification.tsx'),
   route('sehri-dua','routes/sehri-dua.tsx'),
   route('sehri-wranging','routes/sehri-wranging.tsx'),
   route("siam-home","routes/siam-home.tsx"),
   route('ramadan-calender','routes/ramadan-calender.tsx')




] satisfies RouteConfig;
