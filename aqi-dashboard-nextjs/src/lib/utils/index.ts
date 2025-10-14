export const getAQIColorClass = (aqi: number): string => {
  if (aqi >= 0 && aqi <= 50) return "text-green-600";
  else if (aqi > 50 && aqi <= 100) return "text-lime-500";
  else if (aqi > 100 && aqi <= 200) return "text-yellow-500";
  else if (aqi > 200 && aqi <= 300) return "text-orange-500";
  else if (aqi > 300 && aqi <= 400) return "text-red-500";
  else if (aqi > 400 && aqi <= 500) return "text-red-800";
  else return "text-gray-500";
};

export const getAQIBgColor = (aqi: number): string => {
  if (aqi >= 0 && aqi <= 50) return "bg-green-100";
  else if (aqi > 50 && aqi <= 100) return "bg-lime-100";
  else if (aqi > 100 && aqi <= 200) return "bg-yellow-100";
  else if (aqi > 200 && aqi <= 300) return "bg-orange-100";
  else if (aqi > 300 && aqi <= 400) return "bg-red-100";
  else if (aqi > 400 && aqi <= 500) return "bg-red-200";
  else return "bg-gray-100";
};

export const getAQIStatusText = (aqi: number): string => {
  if (aqi >= 0 && aqi <= 50) return "Good";
  else if (aqi > 50 && aqi <= 100) return "Moderate";
  else if (aqi > 100 && aqi <= 200) return "Unhealthy for Sensitive Groups";
  else if (aqi > 200 && aqi <= 300) return "Unhealthy";
  else if (aqi > 300 && aqi <= 400) return "Very Unhealthy";
  else if (aqi > 400 && aqi <= 500) return "Hazardous";
  else return "Unknown";
};

export const getTimeForChart = (timeStamp: number): string => {
  const time = new Date(timeStamp);
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  return `${hours}:${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds} ${hours >= 12 ? 'PM' : 'AM'}`;
};

export const formatDateTime = (timeStamp: number): string => {
  return new Date(timeStamp).toLocaleString().replace(" GMT", "");
};
