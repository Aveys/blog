import * as React from "react";
import styled from "@emotion/styled";
import FloatingMenuItem from "./FloatingMenuItem";

interface FloatingMenuState {
    toggled : boolean
}

interface FloatingMenuProps {

}
const StyledFloatingMenu = styled.div`
	position: absolute;
	right: 10%;
	bottom: 90%;
	height: 42px;
	text-align: right;
	border-radius: 100px;
	z-index: 9999;
	
}
`;
class FloatingMenu extends React.Component<FloatingMenuProps, FloatingMenuState> {
    constructor(props: FloatingMenuProps) {
        super(props);

        this.state = {
            toggled: false
        }
    }

    toggleMenu() {
        this.setState({toggled: !this.state.toggled});
    }

    render() {
        let buttons = [];
        let className = "floating-menu";
        let icon = "location_on";
        let href = "#modal-close";

        if (this.state.toggled) {
            className += " open";
            icon = "clear";
            href = "#locationPanel"
        }
        buttons.push(<FloatingMenuItem icon={icon} action={this.toggleMenu.bind(this)} href={href} key="m"/>);

        return(<StyledFloatingMenu className={className}>
                {buttons}
            </StyledFloatingMenu>);
    }
}

export default FloatingMenu;