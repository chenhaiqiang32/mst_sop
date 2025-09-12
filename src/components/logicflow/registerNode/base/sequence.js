import { PolylineEdge, PolylineEdgeModel } from '@logicflow/core';

class SequenceModel extends PolylineEdgeModel {
  setAttributes() {
    this.offset = 30
    this.isAnimation = true
  }

  setHovered(isHovered) {
    super.setHovered(isHovered);
  }

  setSelected(isSelected) {
    super.setSelected(isSelected);
  }

  getEdgeStyle() {
    const style = super.getEdgeStyle();
    style.stroke = '#9ac6ff';
    // style.strokeDasharray = '0';
    style.strokeWidth = 1;
    if (this.isHovered || this.isSelected) {
      style.stroke = '#2883FB'
    }
    return style;
  }

  getTextStyle() {
    const style = super.getTextStyle();
    style.color = '#565758';
    style.fontSize = 12;
    return style;
  }

  getTextPosition() {
    const position = super.getTextPosition();
    const currentPositionList = this.points.split(' ');
    const pointsList = [];
    currentPositionList &&
      currentPositionList.forEach((item) => {
        const [x, y] = item.split(',');
        pointsList.push({ x: Number(x), y: Number(y) });
      });
    if (pointsList.length > 1) {
      const { x: x1, y: y1 } = pointsList[0];
      const { x: x2, y: y2 } = pointsList[1];
      let distence = 50;
      // 垂直
      if (x1 === x2) {
        if (y2 < y1) {
          // 上
          distence = -50;
        }
        position.y = y1 + distence;
        position.x = x1;
      } else {
        // 水平
        if (x2 < x1) {
          // 左
          distence = -50;
        }
        position.x = x1 + distence;
        position.y = y1 - 10;
      }
    }
    return position;
  }

  getEdgeAnimationStyle() {
    const style = super.getEdgeAnimationStyle();
    style.animationDuration = '30s';
    const { status } = this.properties;
    if (status == 9) {
      style.strokeDasharray = '8 6';
      style.stroke = 'green'
    } else {
      style.strokeDasharray = '0'
      style.stroke = '#9ac6ff'
    }
    return style;
  }
}

export default {
  type: 'sequence',
  view: PolylineEdge,
  model: SequenceModel
};
