#!/usr/bin/env python3
"""
Converts verified original hotel photography from Hotel Images.zip into
optimized WebP assets under assets/img/hotels/ and assets/img/editorial/.
Excludes low-res thumbnails, screenshots, signage, and watermarked CGI renders.
"""
import io
import json
import zipfile
from pathlib import Path
from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None

ROOT = Path(__file__).resolve().parent.parent
ZIP_PATH = ROOT / 'Hotel Images.zip'
OUT_HOTELS = ROOT / 'assets' / 'img' / 'hotels'
OUT_EDITORIAL = ROOT / 'assets' / 'img' / 'editorial'

# Verified property photo mapping: hotelId -> list of (zip_rel_path, role, label)
# First item in each list is the primary card/hero exterior photo.
HOTEL_IMAGE_MAP = {
    'hotel-royal-orchid-bangalore': [
        ('Hotel Images/HROB/DJI_0480 copy (3).jpg', 'primary', 'Aerial twilight view'),
        ('Hotel Images/HROB/HROB51216F (2).jpg', 'room', 'Presidential Suite'),
        ('Hotel Images/HROB/HROB51283F (1).jpg', 'room', 'Executive Suite'),
        ('Hotel Images/HROB/HROB51354 (1).jpg', 'room', 'Deluxe King Room'),
        ('Hotel Images/HROB/HROB51361 (1).jpg', 'room', 'Premier Garden View Room'),
    ],
    'hotel-royal-orchid-jaipur': [
        ('Hotel Images/HROJ/Plunge Pool Model_6258.jpg.jpeg', 'primary', 'Plunge Pool Suite'),
        ('Hotel Images/HROJ/Pool Model_6149.jpg.jpeg', 'gallery', 'Rooftop Pool'),
        ('Hotel Images/HROJ/Facade2_6192.jpg.jpeg', 'gallery', 'Hotel Facade'),
    ],
    'laxminarayan-palace-resort-vadodara': [
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Facade_New wing (1).jpg', 'primary', 'Palace Facade & Pool'),
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Facade Aerial__new wing A (2).jpg', 'gallery', 'Aerial Palace View'),
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Pool Aerial B (1).jpg', 'gallery', 'Courtyard Swimming Pool'),
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Room Deluxe King A.jpg', 'room', 'Deluxe King Room'),
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Room Superior King A.jpg', 'room', 'Superior King Room'),
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Room Suite A.jpg', 'room', 'Royal Living Suite'),
        ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Room Suite B.jpg', 'room', 'Four-Poster Heritage Suite'),
    ],
    'regenta-central-grand-exotica-pune': [
        ('Hotel Images/Regenta Central Grand Exotica Pune/Picture2.jpg.jpeg', 'primary', 'Hotel Entrance'),
    ],
    'regenta-central-hotel-convention-centre-nagpur': [
        ('Hotel Images/Regenta Central Hotel & Convention Centre Nagpur/148134695.jpg', 'primary', 'Hotel Exterior'),
    ],
    'regenta-central-imperial-candolim': [
        ('Hotel Images/Regenta Central Imperial Candolim Goa/RCIC GOA.jpg', 'primary', 'Hotel Exterior at Dusk'),
        ('Hotel Images/Regenta Central Imperial Candolim Goa/Deluxe Room (1).jpg', 'room', 'Deluxe Room'),
        ('Hotel Images/Regenta Central Imperial Candolim Goa/Club Room1 (1).jpg', 'room', 'Club Room'),
        ('Hotel Images/Regenta Central Imperial Candolim Goa/Imperial suite 1.jpg', 'room', 'Imperial Suite'),
        ('Hotel Images/Regenta Central Imperial Candolim Goa/Regenta_Candolim3470.jpg', 'gallery', 'Courtyard Pool'),
    ],
    'regenta-resorts-sakleshpur': [
        ('Hotel Images/Regenta Resort Sakleshpur/Regenta_Sakleshpur23251.jpg', 'primary', 'Forest Veranda'),
        ('Hotel Images/Regenta Resort Sakleshpur/Regenta_Sakleshpur23247.jpg', 'room', 'Timber Cottage Suite'),
        ('Hotel Images/Regenta Resort Sakleshpur/Regenta_Sakleshpur23126.jpg', 'room', 'Cottage Room'),
        ('Hotel Images/Regenta Resort Sakleshpur/Regenta_Sakleshpur23267.jpg', 'room', 'Garden View Room'),
        ('Hotel Images/Regenta Resort Sakleshpur/Regenta_Sakleshpur23091.jpg', 'gallery', 'Hillside Exterior'),
    ],
    'regenta-suites-gurugram': [
        ('Hotel Images/Regenta Suites Gurugram/7 (2).jpg', 'primary', 'Exterior at Twilight'),
        ('Hotel Images/Regenta Suites Gurugram/161A5063.JPG', 'room', 'Suite Living Room'),
        ('Hotel Images/Regenta Suites Gurugram/161A5211.JPG', 'room', 'Terrace Suite Bedroom'),
        ('Hotel Images/Regenta Suites Gurugram/161A5236.JPG', 'gallery', 'Private Terrace'),
    ],
    'royal-orchid-beach-resort-spa-goa': [
        ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid_Goa_DroneDJI_0065.jpg', 'primary', 'Beachfront Lawns & Resort'),
        ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid_Goa_DroneDJI_0048.jpg', 'gallery', 'Lagoon Pool Aerial'),
        ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid-Goa0506.tif', 'room', 'Deluxe Garden Room'),
        ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid-Goa30654F.tif', 'room', 'Balcony Suite'),
        ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid_Goa3367.jpg', 'room', 'Club Room'),
        ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid_Goa3436.jpg', 'room', 'Terrace Room'),
    ],
    'royal-orchid-brindavan-garden-palace-spa-mysore': [
        ('Hotel Images/Royal Orchid Brindavan Garden Mysore/KRS-0229561@1.25x.png', 'primary', 'Illuminated Palace & Brindavan Gardens'),
        ('Hotel Images/Royal Orchid Brindavan Garden Mysore/Brindavan.jpg (1).jpeg', 'gallery', 'Palace Facade & Lawns'),
        ('Hotel Images/Royal Orchid Brindavan Garden Mysore/King Room.jpg', 'room', 'Heritage King Room'),
        ('Hotel Images/Royal Orchid Brindavan Garden Mysore/King room 1.jpg', 'room', 'Palace King Suite'),
        ('Hotel Images/Royal Orchid Brindavan Garden Mysore/Queen Room.jpg', 'room', 'Queen Heritage Room'),
    ],
    'royal-orchid-central-kireeti-hampi': [
        ('Hotel Images/Royal Orchid Central Kireeti Hampi/PanFacade-R O Hospet 85185 Panorama.jpg', 'primary', 'Hotel Dusk Facade'),
        ('Hotel Images/Royal Orchid Central Kireeti Hampi/Facade-R O Hospet 85131 Panorama22.tif', 'gallery', 'Lawns & Exterior'),
        ('Hotel Images/Royal Orchid Central Kireeti Hampi/PrezSuite-RoomPS-R O Hospet 85286 Panorama - Copy.tif', 'room', 'Presidential Suite'),
        ('Hotel Images/Royal Orchid Central Kireeti Hampi/JrSuite-R O Hospet 85285_Colorised.jpg', 'room', 'Junior Suite'),
        ('Hotel Images/Royal Orchid Central Kireeti Hampi/RoomF-R O Hospet 85274 Panorama_edited.jpg', 'room', 'Deluxe Room'),
    ],
    'royal-orchid-central-pune': [
        ('Hotel Images/Royal Orchid Central Pune/PanFacade.jpg', 'primary', 'Rooftop Poolside & Cabanas'),
        ('Hotel Images/Royal Orchid Central Pune/Pan facade2.jpg', 'gallery', 'Hotel Facade & Pool'),
        ('Hotel Images/Royal Orchid Central Pune/Pan_Room.jpg', 'room', 'Superior Room'),
    ],
    'royal-orchid-central-bangalore': [
        ('Hotel Images/Royal Orchid Central, Bangalore/Royal Central4040.jpg', 'primary', 'Wood-Paneled Dining Lounge'),
        ('Hotel Images/Royal Orchid Central, Bangalore/Club Room.jpg', 'room', 'Club Room'),
        ('Hotel Images/Royal Orchid Central, Bangalore/Bathroom.jpg', 'gallery', 'Executive Bath'),
    ],
    'royal-orchid-metropole-mysuru': [
        ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29871.jpg.jpeg', 'primary', 'Heritage Facade'),
        ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29842.jpg', 'dining', 'Colonial Veranda Dining'),
        ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29724 (1).jpg', 'room', 'Heritage Four-Poster Room'),
        ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29826.jpg', 'room', 'Maharaja Suite'),
        ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29829.jpg', 'room', 'Deluxe Heritage Room'),
        ('Hotel Images/Royal Orchid Metropole Mysore/Metropol.jpg.jpeg', 'gallery', 'Colonnade Entrance'),
    ],
    'royal-orchid-resort-convention-centre-bangalore': [
        ('Hotel Images/Royal Orchid Resort & Convention Centre Bangalore/19.jpg', 'primary', 'Resort Entrance & Palms'),
        ('Hotel Images/Royal Orchid Resort & Convention Centre Bangalore/5 (2).jpg', 'room', 'Executive Cottage Suite'),
        ('Hotel Images/Royal Orchid Resort & Convention Centre Bangalore/6-Bedrooma.jpg', 'room', 'Deluxe Room'),
        ('Hotel Images/Royal Orchid Resort & Convention Centre Bangalore/9-Balconya.jpg', 'gallery', 'Private Garden Patio'),
        ('Hotel Images/Royal Orchid Resort & Convention Centre Bangalore/RO_Resort50729.jpg', 'gallery', 'Cottages by the Pond'),
    ],
}

# Editorial landscape crops (16:9 / 1600x900+) derived from high-res verified original photos
EDITORIAL_MAP = {
    'hero-goa-utorda.webp': ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid_Goa_DroneDJI_0065.jpg', 1800, (16, 9)),
    'hero-vadodara-palace.webp': ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Facade_New wing (1).jpg', 1800, (16, 9)),
    'hero-mysore-brindavan.webp': ('Hotel Images/Royal Orchid Brindavan Garden Mysore/KRS-0229561@1.25x.png', 1800, (16, 9)),
    'hero-bangalore-hrob.webp': ('Hotel Images/HROB/DJI_0480 copy (3).jpg', 1800, (16, 9)),
    'hero-metropole-mysore.webp': ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29871.jpg.jpeg', 1800, (16, 9)),
    'hero-pool-vadodara.webp': ('Hotel Images/Laxminarayan Palace Resort, Iconiqa Collection/Pool Aerial B (1).jpg', 1800, (16, 9)),
    'hero-goa-lagoon.webp': ('Hotel Images/Royal Orchid Beach Resort & Spa, Utorda, Goa/RoyalOrchid_Goa_DroneDJI_0048.jpg', 1800, (16, 9)),
    'dining-metropole.webp': ('Hotel Images/Royal Orchid Metropole Mysore/RO_Metropole29842.jpg', 1400, (3, 2)),
    'resort-bangalore.webp': ('Hotel Images/Royal Orchid Resort & Convention Centre Bangalore/19.jpg', 1600, (16, 9)),
}


def save_resized_webp(im: Image.Image, dest: Path, max_w: int, aspect=None, quality=84):
    dest.parent.mkdir(parents=True, exist_ok=True)
    work = im.convert('RGB')
    if aspect:
        target_ratio = aspect[0] / aspect[1]
        w, h = work.size
        cur_ratio = w / h
        if cur_ratio > target_ratio:
            new_w = int(h * target_ratio)
            left = (w - new_w) // 2
            work = work.crop((left, 0, left + new_w, h))
        elif cur_ratio < target_ratio:
            new_h = int(w / target_ratio)
            top = max(0, (h - new_h) // 2)
            work = work.crop((0, top, w, top + new_h))
    if work.width > max_w:
        new_h = round(work.height * (max_w / work.width))
        work = work.resize((max_w, new_h), Image.Resampling.LANCZOS)
    work.save(dest, format='WEBP', quality=quality, method=4)
    return work.size


def main():
    OUT_HOTELS.mkdir(parents=True, exist_ok=True)
    OUT_EDITORIAL.mkdir(parents=True, exist_ok=True)

    manifest = {}
    with zipfile.ZipFile(ZIP_PATH, 'r') as zf:
        for hotel_id, items in HOTEL_IMAGE_MAP.items():
            hotel_dir = OUT_HOTELS / hotel_id
            hotel_entries = []
            for idx, (zip_rel, role, label) in enumerate(items):
                data = zf.read(zip_rel)
                with Image.open(io.BytesIO(data)) as im:
                    im = ImageOps.exif_transpose(im)
                    stem = f"{idx:02d}-{role}"
                    lg_path = hotel_dir / f"{stem}.webp"
                    sm_path = hotel_dir / f"{stem}-sm.webp"
                    w_lg, h_lg = save_resized_webp(im, lg_path, 1500, quality=84)
                    w_sm, h_sm = save_resized_webp(im, sm_path, 760, quality=82)
                    hotel_entries.append({
                        'role': role,
                        'label': label,
                        'src': f"assets/img/hotels/{hotel_id}/{stem}.webp",
                        'thumb': f"assets/img/hotels/{hotel_id}/{stem}-sm.webp",
                        'width': w_lg,
                        'height': h_lg,
                        'thumbWidth': w_sm,
                        'thumbHeight': h_sm,
                    })
                    print(f"OK {hotel_id}/{stem}: {w_lg}x{h_lg} ({lg_path.stat().st_size//1024}KB) | thumb {w_sm}x{h_sm} ({sm_path.stat().st_size//1024}KB)")
            manifest[hotel_id] = hotel_entries

        for fname, (zip_rel, max_w, aspect) in EDITORIAL_MAP.items():
            data = zf.read(zip_rel)
            with Image.open(io.BytesIO(data)) as im:
                im = ImageOps.exif_transpose(im)
                dest = OUT_EDITORIAL / fname
                w, h = save_resized_webp(im, dest, max_w, aspect=aspect, quality=85)
                print(f"OK editorial/{fname}: {w}x{h} ({dest.stat().st_size//1024}KB)")

    manifest_path = ROOT / 'tools' / 'image-manifest.json'
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding='utf-8')
    print(f"Wrote {manifest_path}")


if __name__ == '__main__':
    main()
