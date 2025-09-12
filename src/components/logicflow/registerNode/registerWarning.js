import Vue from 'vue'
import Warning from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerWarning(lf) {
  lf.register('warning', ({ HtmlNode, HtmlNodeModel }) => {
    class WarningNode extends HtmlNode {
      setHtml(rootEl) {
        const { model } = this.props
        const { properties } = this.props.model;
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(Warning, {
              props: {
                ...properties,
                id: model.id,
                isSelected: model.isSelected
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class WarningNodeModel extends HtmlNodeModel {
      initNodeData(data) {
        super.initNodeData(data)
        this.text.editable = false
        const { width, height, anchorsOffset } = initNodeSize()
        this.width = width
        this.height = height
        this.anchorsOffset = anchorsOffset
      }

      getConnectedTargetRules() {
        const rules = super.getConnectedTargetRules()
        const notAsTarget = {
          message: '不能自己连接自己',
          validate: (source, target) => {
            const rus = source.id == target.id;
            return !rus
          }
        }

        rules.push(notAsTarget)
        return rules
      }
    }
    return {
      view: WarningNode,
      model: WarningNodeModel
    }
  })
}
