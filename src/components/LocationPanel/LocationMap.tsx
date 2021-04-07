import * as React from 'react';
import config from '../../website-config';

interface LocationMapProps {
    width: number;
    height: number;
    place: string;
}

class LocationMap extends React.Component<LocationMapProps> {

    generateSource(): string{
        const place = this.props.place.replace(' ','+');
        return "https://www.google.com/maps/embed/v1/place?key="+config.mapsKey+"&q="+place;
    }

    render(): React.ReactNode {
        return (<iframe
            width={this.props.width}
            height={this.props.height}
            loading="lazy"
            frameBorder="0" style={{border: 0}}
            src={this.generateSource()} allowFullScreen>
        </iframe>);
    }
}

export default LocationMap;