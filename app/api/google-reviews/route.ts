type Review = {name:string; rating:number; text?:{text:string}; authorAttribution:{displayName:string;uri?:string}; relativePublishTimeDescription:string};
export async function GET(){
  const key=process.env.GOOGLE_PLACES_API_KEY, id=process.env.GOOGLE_PLACE_ID;
  if(!key || !id) {
    console.warn("Google reviews: missing", !key && "GOOGLE_PLACES_API_KEY", !id && "GOOGLE_PLACE_ID");
    return Response.json([], {status:503,headers:{"Cache-Control":"no-store"}});
  }
  try {
    const response=await fetch("https://places.googleapis.com/v1/places/"+encodeURIComponent(id),{
      headers:{"X-Goog-Api-Key":key,"X-Goog-FieldMask":"reviews"},
      cache:"no-store",signal:AbortSignal.timeout(5000)
    });
    if(!response.ok) {
      const result=await response.json().catch(()=>null);
      console.warn("Google reviews request failed", response.status, result?.error?.status, result?.error?.details?.[0]?.reason);
      return Response.json([], {status:502,headers:{"Cache-Control":"no-store"}});
    }
    const {reviews=[]}=await response.json();
    return Response.json(reviews.map((r:Review)=>({
      id:r.name,source:"Google",rating:r.rating,comment:r.text?.text||"",
      name:r.authorAttribution.displayName,profile:r.authorAttribution.uri,date:r.relativePublishTimeDescription
    })),{headers:{"Cache-Control":"no-store"}});
  } catch { console.warn("Google reviews unavailable or timed out"); return Response.json([],{status:503,headers:{"Cache-Control":"no-store"}}); }
}
