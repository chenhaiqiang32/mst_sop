import Vue from 'vue'
import Start from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerStart(lf) {
  lf.register('start', ({ HtmlNode, HtmlNodeModel }) => {
    class StartNode extends HtmlNode {
      setHtml(rootEl) {
        const { model } = this.props
        const { properties } = this.props.model
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(Start, {
              props: {
                ...properties,
                id: model.id
              },
              on: {
                'copy-event': (id) => {
                  lf.cloneNode(id)
                },
                'transform-event': (type) => {
                  console.log('transform-event', type)
                },
                'delete-event': (id) => {
                  lf.deleteNode(id)
                }
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class StartNodeModel extends HtmlNodeModel {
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
          message: '1',
          validate: () => false
        }

        rules.push(notAsTarget)
        return rules
      }
    }
    return {
      view: StartNode,
      model: StartNodeModel
    }
  })
}
