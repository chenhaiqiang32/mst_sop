import Vue from 'vue'
import Alert from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerAlert(lf) {
  lf.register('alert', ({ HtmlNode, HtmlNodeModel }) => {
    class AlertNode extends HtmlNode {
      setHtml(rootEl) {
        const { model } = this.props
        const { properties } = this.props.model
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(Alert, {
              props: {
                ...properties,
                id: model.id
              },
              on: {
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class AlertNodeModel extends HtmlNodeModel {
      initNodeData(data) {
        super.initNodeData(data)
        this.text.editable = false
        const { width, height, anchorsOffset } = initNodeSize()
        this.width = width
        this.height = height
        this.anchorsOffset = anchorsOffset
      }
    }
    return {
      view: AlertNode,
      model: AlertNodeModel
    }
  })
}
