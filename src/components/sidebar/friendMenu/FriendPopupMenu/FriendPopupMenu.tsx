import { BiSolidUserPlus,  BiSolidMessage, BiSolidUserCircle , BiBlock} from "react-icons/bi";

import { useLayoutEffect, useRef, useState } from "react";
import type { PopupPosition } from '../../../../types/PopupPosition';
import './FriendPopupMenu.css'

type FriendPopupMenuProps = {
        position: PopupPosition | null;
}

export default function FriendPopupMenu({position} : FriendPopupMenuProps) {
    const popupRef = useRef<HTMLDivElement>(null);

    const [finalPosition, setFinalPosition] = useState<PopupPosition | null>(null);

    useLayoutEffect(() => {
        if (!position || !popupRef.current) return;

        const popup = popupRef.current.getBoundingClientRect();

        const gap = 10;

        let x = position.x - popup.width - 10;
        let y = position.y;

        // If popup goes outside the left side
        if (x < 0) {
            x = position.x + gap;
        }

        // If popup goes below the screen
        if (y + popup.height > window.innerHeight) {
            y = window.innerHeight - popup.height - gap;
        }

        setFinalPosition({
            x,
            y
        });

    }, [position]);

    if (!position) return null;

    return (
        <div 
            ref={popupRef}
            className="FriendPopupMenuWrapper"
            style={{
                left: finalPosition?.x,
                top: finalPosition?.y
            }}
            >
                
            <div>
                <BiSolidUserPlus/>
                <span>Invite to Lobby</span>
            </div>
            <div>
                <BiSolidMessage/>
                <span>Send Message</span>
            </div>
            <div>
                <BiSolidUserCircle/>
                <span>View Profile</span>
            </div>
            <div className="RedOption">
                <BiBlock/>
                <span>Remove friend</span>
            </div>
        </div>
    );
}