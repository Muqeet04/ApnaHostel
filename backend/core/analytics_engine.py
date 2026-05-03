def calculate_monthly_revenue(bookings,target_month=None,target_year=None):
    total=0.0
    i=0
    while i<len(bookings):
        b=bookings[i]
        status=b.get("booking_status","") if isinstance(b,dict) else getattr(b,"booking_status","")
        rent=float(b.get("monthly_rent",0)) if isinstance(b,dict) else float(getattr(b,"monthly_rent",0))
        if status in ("confirmed","completed"):
            if target_month is not None and target_year is not None:
                ci=b.get("check_in_date") if isinstance(b,dict) else getattr(b,"check_in_date",None)
                if ci is not None:
                    m=ci.month if hasattr(ci,"month") else None
                    y=ci.year if hasattr(ci,"year") else None
                    if m==target_month and y==target_year:
                        total+=rent
                    elif ci.month<=target_month:
                        co=b.get("check_out_date") if isinstance(b,dict) else getattr(b,"check_out_date",None)
                        if co is None or (co.year>=target_year and co.month>=target_month):
                            total+=rent
            else:
                total+=rent
        i+=1
    return round(total,2)

def calculate_occupancy_rate(rooms):
    total=0
    occupied=0
    i=0
    while i<len(rooms):
        r=rooms[i]
        total+=1
        status=r.get("status","") if isinstance(r,dict) else getattr(r,"status","")
        if status=="full":
            occupied+=1
        elif status=="available":
            occ=r.get("occupancy",0) if isinstance(r,dict) else getattr(r,"occupancy",0)
            cap=r.get("capacity",1) if isinstance(r,dict) else getattr(r,"capacity",1)
            if occ>0:
                occupied+=occ/cap
        i+=1
    if total==0:
        return 0.0
    return round((occupied/total)*100,1)

def revenue_by_hostel(bookings,room_hostel_map):
    result={}
    i=0
    while i<len(bookings):
        b=bookings[i]
        rid=str(b.get("room_id","")) if isinstance(b,dict) else str(getattr(b,"room_id",""))
        hid=room_hostel_map.get(rid,"unknown")
        rent=float(b.get("monthly_rent",0)) if isinstance(b,dict) else float(getattr(b,"monthly_rent",0))
        status=b.get("booking_status","") if isinstance(b,dict) else getattr(b,"booking_status","")
        if status in ("confirmed","completed"):
            if hid in result:
                result[hid]+=rent
            else:
                result[hid]=rent
        i+=1
    return result
