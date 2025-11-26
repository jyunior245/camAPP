import { Photo } from "../model/entities/Photo";

export function useGalleryViewModel(photos: Photo[]) {
    return {
        orderedPhotos: [...photos].sort((a, b) => b.timestamp - a.timestamp),
    };
}
