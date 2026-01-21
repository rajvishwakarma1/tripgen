'use client';

import { Box, Grid } from '@chakra-ui/react';
import VideoCard from './VideoCard';

interface Video {
    id: string;
    thumbnail: string;
    title: string;
    location: string;
    likes: number;
}

interface VideoGridProps {
    videos: Video[];
    onVideoClick?: (video: Video) => void;
}

export default function VideoGrid({ videos, onVideoClick }: VideoGridProps) {
    return (
        <Grid templateColumns="repeat(2, 1fr)" gap={3}>
            {videos.map((video) => (
                <VideoCard
                    key={video.id}
                    thumbnail={video.thumbnail}
                    title={video.title}
                    location={video.location}
                    likes={video.likes}
                    onClick={() => onVideoClick?.(video)}
                />
            ))}
        </Grid>
    );
}
