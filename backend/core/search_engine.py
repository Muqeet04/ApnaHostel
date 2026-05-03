import math

def _haversine(lat1,lon1,lat2,lon2):
    R=6371.0
    dlat=math.radians(lat2-lat1)
    dlon=math.radians(lon2-lon1)
    a=math.sin(dlat/2)*math.sin(dlat/2)+math.cos(math.radians(lat1))*math.cos(math.radians(lat2))*math.sin(dlon/2)*math.sin(dlon/2)
    c=2*math.atan2(math.sqrt(a),math.sqrt(1-a))
    return R*c

def _partition(arr,low,high,key):
    pivot=key(arr[high])
    i=low-1
    j=low
    while j<high:
        if key(arr[j])<=pivot:
            i+=1
            arr[i],arr[j]=arr[j],arr[i]
        j+=1
    arr[i+1],arr[high]=arr[high],arr[i+1]
    return i+1

def _quicksort(arr,low,high,key):
    if low<high:
        pi=_partition(arr,low,high,key)
        _quicksort(arr,low,pi-1,key)
        _quicksort(arr,pi+1,high,key)

def sort_by_key(items,key):
    arr=list(items)
    if len(arr)>1:
        _quicksort(arr,0,len(arr)-1,key)
    return arr

def filter_rooms(rooms,price_min=None,price_max=None,room_type=None,is_ac=None,gender_type=None):
    result=[]
    i=0
    while i<len(rooms):
        r=rooms[i]
        price=float(r.get("price_per_month",0)) if isinstance(r,dict) else float(r.price_per_month)
        if price_min is not None and price<price_min:
            i+=1
            continue
        if price_max is not None and price>price_max:
            i+=1
            continue
        ac=r.get("is_ac",False) if isinstance(r,dict) else r.is_ac
        if is_ac is not None and ac!=is_ac:
            i+=1
            continue
        gt=r.get("gender_type","") if isinstance(r,dict) else getattr(r,"gender_type","")
        if gender_type is not None and gt!=gender_type:
            i+=1
            continue
        result.append(r)
        i+=1
    return result

def search_by_location(rooms_with_hostels,lat=None,lon=None,city=None,radius_km=10.0):
    result=[]
    i=0
    while i<len(rooms_with_hostels):
        item=rooms_with_hostels[i]
        if city is not None:
            item_city=item.get("city","").lower() if isinstance(item,dict) else getattr(item,"city","").lower()
            if city.lower() not in item_city:
                i+=1
                continue
        if lat is not None and lon is not None:
            item_lat=item.get("latitude") if isinstance(item,dict) else getattr(item,"latitude",None)
            item_lon=item.get("longitude") if isinstance(item,dict) else getattr(item,"longitude",None)
            if item_lat is not None and item_lon is not None:
                dist=_haversine(lat,lon,item_lat,item_lon)
                if dist>radius_km:
                    i+=1
                    continue
                if isinstance(item,dict):
                    item["distance_km"]=round(dist,2)
                else:
                    item.distance_km=round(dist,2)
            else:
                i+=1
                continue
        result.append(item)
        i+=1
    return result
